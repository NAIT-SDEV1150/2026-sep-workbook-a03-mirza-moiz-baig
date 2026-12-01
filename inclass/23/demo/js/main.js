import './user-card.js';
import { users } from './users.js';

const userList = document.querySelector('#user-list');
const followCount = document.querySelector('#follow-count');

function updateFollowCount() {
  const followedCards = userList.querySelectorAll('user-card[followed]');// <user-card followed>>
  followCount.textContent = `Following ${followedCards.length} user${followedCards.length === 1 ? '' : 's'}.`;
}

function renderUser(user) {
  const card = document.createElement('user-card');
  card.user = user; // use a setter
  userList.append(card);
}

userList.addEventListener('follow-change', (event) => {
  console.log('follow-change', event.detail);
  updateFollowCount();
});

users.forEach(renderUser);

userList.querySelector('user-card')?.follow();
updateFollowCount();