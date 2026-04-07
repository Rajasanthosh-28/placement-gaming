import m1 from '../assets/male_avatar_1.png';
import m2 from '../assets/male_avatar_2.png';
import m3 from '../assets/male_avatar_3.png';
import f1 from '../assets/female_avatar_1.png';
import f2 from '../assets/female_avatar_2.png';
import f3 from '../assets/female_avatar_3.png';
import maleDefault from '../assets/male_avatar.png';
import femaleDefault from '../assets/female_avatar.png';

export const avatarMap = {
  male_1: m1,
  male_2: m2,
  male_3: m3,
  female_1: f1,
  female_2: f2,
  female_3: f3,
};

const femaleNames = ['sarah','priya','ananya','neha','shreya','divya','pooja','riya','kavya','meera','aisha','jessica','emily','sophia','olivia','emma','ava','mia','isabella','charlotte','amelia','mary','jane','anna','lily','grace','lisa','nancy','karen','helen','sandra','donna','carol','ruth','sharon','michelle','laura','alice','anjali','deepa','nandini','fatima','zara'];

/**
 * Get avatar image source for a user. Priority:
 * 1. Stored avatarId from signup (localStorage or user object)
 * 2. Gender-based fallback from name detection
 */
export const getAvatarSrc = (name, avatarId) => {
  // If an avatarId was chosen during signup, use that
  if (avatarId && avatarMap[avatarId]) return avatarMap[avatarId];

  // Check localStorage for current user's avatar
  const storedAvatarId = localStorage.getItem('userAvatar');
  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
  if (storedUser.name === name && storedAvatarId && avatarMap[storedAvatarId]) {
    return avatarMap[storedAvatarId];
  }

  // Fallback: name-based gender detection
  if (!name) return maleDefault;
  const firstName = name.split(' ')[0].toLowerCase();
  return femaleNames.includes(firstName) ? femaleDefault : maleDefault;
};

export const maleAvatars = [
  { id: 'male_1', src: m1, label: 'Professional' },
  { id: 'male_2', src: m2, label: 'Casual' },
  { id: 'male_3', src: m3, label: 'Formal' },
];

export const femaleAvatars = [
  { id: 'female_1', src: f1, label: 'Professional' },
  { id: 'female_2', src: f2, label: 'Casual' },
  { id: 'female_3', src: f3, label: 'Formal' },
];
