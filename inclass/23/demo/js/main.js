import './user-card.js';
import { users } from './users.js';

const userList = document.querySelector('#user-list');
const followCount = document.querySelector('#follow-count');

function updateFollowCount() {
  // TODO: Count followed cards and update followCount.
}

function renderUser(user) {
  const card = document.createElement('user-card');
  card.user = user; // use a setter
  userList.append(card);
}

userList.addEventListener('follow-change', () => {
  // TODO: Update the follow count when a card dispatches follow-change.
});

users.forEach(renderUser);
