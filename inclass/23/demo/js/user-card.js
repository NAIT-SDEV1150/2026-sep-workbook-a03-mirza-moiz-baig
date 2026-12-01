const template = document.createElement('template');

template.innerHTML = `
  <style>
    :host {
      display: block;
    }

    .card {
      display: grid;
      grid-template-columns: 72px 1fr;
      gap: 0.85rem;
      align-items: start;
      min-height: 168px;
      padding: 1rem;
      border: 1px solid #9aa8ba;
      border-radius: 8px;
      background: #ffffff;
      color: #172033;
    }
      :host([followed]) .card {
      border-color: #0f766e;
      border-width: 2px;
      box-shadow: 0 0 0 3px #ccfbf1;
     }
    img {
      width: 72px;
      height: 72px;
      border-radius: 50%;
      object-fit: cover;
    }

    h2 {
      margin: 0;
      font-size: 1.1rem;
    }

    p {
      margin: 0.35rem 0 0;
      color: #5f6f84;
      line-height: 1.4;
    }

    button {
      margin-top: 0.75rem;
      cursor: pointer;
      padding: 0.45rem 0.75rem;
      border: 1px solid #0f766e;
      border-radius: 6px;
      background: #0f766e;
      color: #ffffff;
      font: inherit;
      font-weight: 700;
    }
  </style>

  <article class="card">
    <img src="" alt="">
    <div>
      <h2></h2>
      <p class="location"></p>
      <p class="about"></p>
      <button type="button">Follow</button>
    </div>
  </article>
`;

class UserCard extends HTMLElement {
  #followed = false; // completely private fields
  #user = null;// can be read or set through getters and setters.

  constructor() {
    super();

    const shadow = this.attachShadow({ mode: 'open' });
    const content = template.content.cloneNode(true);

    this.image = content.querySelector('img');
    this.nameElement = content.querySelector('h2');
    this.locationElement = content.querySelector('.location');
    this.aboutElement = content.querySelector('.about');
    this.button = content.querySelector('button');
    this.handleButtonClick = this.handleButtonClick.bind(this); // binds the meaning of "this" keyword for this particular method.

    shadow.append(content);
  }

  connectedCallback() { // is important because its where and when the event listener is attached to the button.
    this.button.addEventListener('click', this.handleButtonClick);
    this.render();
  }

  disconnectedCallback() { // is important bcz we dont want event listeners on our user-card instances if that instance is removed from the page.
    this.button.removeEventListener('click', this.handleButtonClick);
  }

  static get observedAttributes() {
    return ['avatar', 'followed'];
  }
  
  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) {
      return;
    }
    if ( name === 'avatar') {
      this.image.src = newValue || 'assets/avatars/clarence-james.jpg';
    }
    if ( name === 'followed') {
      this.setFollowed(newValue !== null, false);
    }
  }

  set user(value) {
    this.#user = value;
    this.render();
  }

  get user() {
    return null;
  }

  get followed() {
    return this.#followed;
  }

  follow() {
    this.setFollowed(true);
  }

  unfollow() {
    this.setFollowed(false);
  }

  handleButtonClick() {
    this.setFollowed(!this.#followed);
  }

  setFollowed(value, emitEvent = true) {
    this.#followed = Boolean(value);
    this.button.textContent = this.#followed ? 'Following' : 'Follow';
    this.toggleAttribute('followed', this.#followed);
    // <user-card followed>
    // .toggleAttribute('followed', this.#followed) will ensure CSS and state stay aligned.
    if (emitEvent) {
      this.dispatchEvent(new CustomEvent('follow-change', {
        detail: {
          id: this.#user?.id ?? this.getAttribute('user-id') ?? null,
          followed: this.#followed,
        },// detail allows you  to pass custom data along with a custom event so other elements can access that data when they receive the event.
        bubbles: true, //  allow the event to travel upward in the DOM tree.
        composed: true, // allows the event to cross the shadow DOM boundary
      }));
    }
  }

  render() {
    const user = this.#user;

    if(user && this.shadowRoot) {
      this.setAttribute('user-id', user.id);
      this.setAttribute('avatar', user.avatar);
      this.nameElement.textContent = user.name;
      this.locationElement.textContent = user.location;
      this.aboutElement.textContent = user.about;
      this.image.alt = `Profile photo for ${user.name}`;
      this.button.textContent = this.#followed ? 'Following' : 'Follow'; 
    }
  }
}

customElements.define('user-card', UserCard);

/**
 * COMPONENT STATE:
 * It is the data that a component remembers and manages internally.
 * A component is a resuable piece of UI(user interface).
 * Component State is the information that the component currently remembers.
 * When the state changes, component needs to update its UI.
 * State can store:
 * 1) NUMBER
 * 2) STRING
 * 3) BOOLEAN
 * 4) ARRAY
 * 5) OBJECT
 * 6) FORM DATA.
 */
// until this point of time, user-card was just a static component, now we will convert that to a stateful component.
/**
 * Attributes are strings.
 * Properties can hold richer JS values(like user object in this code).
 * This component will expose;
 * 1) a user setter and getter
 * 2) a read-only followed getter
 * 3) follow() and unfollow() methods
 * 4) internal followed state.
 */

/**
 * connectedCallback(): Runs when an element is added to the DOM.
 * 1) addEventListeners
 * 2) set variables/ initialization
 * disconnectedCallback(): Runs when an element is removed from the DOM.
 * 1) removeEventListener
 * static get ObervedAttributes(): watch for changes throughout the lifecycle of the component.
 * 
 * attributeChangedCallback(): whenever an attribute inside observedAttributes changes, run this code.
 */