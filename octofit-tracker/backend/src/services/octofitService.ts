import { Activity, Team, User, Workout } from '../models/index.js';
import mongoose from 'mongoose';

export async function listActivities() {
  return Activity.find().lean();
}

export async function createActivity(input: any) {
  if (!input || typeof input !== 'object') {
    throw Object.assign(new Error('Invalid input'), { status: 400 });
  }
  const { userId, teamId, type, minutes } = input;
  if (!userId || !teamId || !type || minutes === undefined) {
    throw Object.assign(new Error('Missing required fields'), { status: 400 });
  }
  if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(teamId)) {
    throw Object.assign(new Error('Invalid ID format'), { status: 400 });
  }
  const user = await User.findById(userId);
  const team = await Team.findById(teamId);
  if (!user || !team) {
    throw Object.assign(new Error('User or team not found'), { status: 400 });
  }
  const numMinutes = Number(minutes);
  if (Number.isNaN(numMinutes) || numMinutes <= 0) {
    throw Object.assign(new Error('Invalid minutes'), { status: 400 });
  }
  const points = numMinutes;
  const activity = await Activity.create({
    user: user._id,
    team: team._id,
    type,
    minutes: numMinutes,
    points,
    occurredAt: new Date(),
  });
  return activity.toObject();
}

export async function listTeams() {
  return Team.find().lean();
}

export async function createTeam(input: any) {
  if (!input || typeof input !== 'object') {
    throw Object.assign(new Error('Invalid input'), { status: 400 });
  }
  const { name, mascot, members } = input;
  if (!name || !mascot) {
    throw Object.assign(new Error('Missing name or mascot'), { status: 400 });
  }
  const memberIds: mongoose.Types.ObjectId[] = [];
  if (Array.isArray(members)) {
    for (const mId of members) {
      if (!mongoose.Types.ObjectId.isValid(mId)) {
        throw Object.assign(new Error('Invalid member ID format'), { status: 400 });
      }
      const user = await User.findById(mId);
      if (!user) {
        throw Object.assign(new Error('User not found'), { status: 400 });
      }
      memberIds.push(user._id);
    }
  }
  const team = await Team.create({
    name,
    mascot,
    members: memberIds,
  });
  if (memberIds.length > 0) {
    await User.updateMany({ _id: { $in: memberIds } }, { $set: { team: team._id } });
  }
  return team.toObject();
}

export async function getLeaderboard() {
  const pipeline = [
    {
      $group: {
        _id: '$team',
        totalPoints: { $sum: '$points' },
      },
    },
    {
      $sort: { totalPoints: -1 as const },
    },
    {
      $lookup: {
        from: 'teams',
        localField: '_id',
        foreignField: '_id',
        as: 'team',
      },
    },
    {
      $unwind: '$team',
    },
    {
      $project: {
        teamName: '$team.name',
        totalPoints: 1,
      },
    },
  ];

  const results = await Activity.aggregate(pipeline);
  return results.map((entry, index) => ({
    teamName: entry.teamName,
    totalPoints: entry.totalPoints,
    rank: index + 1,
  }));
}

export async function suggestWorkouts(userEmail: string) {
  const user = await User.findOne({ email: userEmail });
  if (!user) {
    throw Object.assign(new Error('User not found'), { status: 404 });
  }
  const activities = await Activity.find({ user: user._id }).lean();
  let focus = user.fitnessGoal;
  if (activities.length > 0) {
    const lastActivity = activities[activities.length - 1];
    if (lastActivity.type === 'run' || lastActivity.type === 'cycle') {
      focus = 'endurance';
    } else if (lastActivity.type === 'strength') {
      focus = 'strength';
    } else {
      focus = lastActivity.type;
    }
  }

  const workouts = await Workout.find({ focus }).lean();
  const allWorkouts = workouts.length > 0 ? workouts : await Workout.find().lean();

  return allWorkouts.map((workout) => ({
    ...workout,
    reason: `Recommended based on your ${focus} activity history and fitness goal.`,
  }));
}

export { User };
