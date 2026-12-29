<template>
  <h2 class="settings-text">Changelog</h2>
  <div>BetterComms changelog</div>
  <div class="settings-spacer" />
  <h2 class="settings-text">1.263 Tetris Update</h2>
   <div class="settings-spacer" />
   <ul>
     <li>Updated Tetris to 1.2</li>
   </ul>
  <h2 class="settings-text">1.262 Public Listens</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Your 5 most recent Listens are now publicly visible on your profile page
    </li>
    <li>
      All Listens can now be publicly viewed by anyone with the button on your
      profile page
    </li>
    <li>
      You can disable Public Listens in the
      <router-link to="/account/privacy">Privacy Settings</router-link>
    </li>
    <li>Update to work with backend 1.133.0</li>
  </ul>
  <h2 class="settings-text">1.261 App Connections</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added
      <router-link to="/account/connections">Connections Settings</router-link>
      for managing App Connections
    </li>
    <li v-markdown>
      To connect to `/api/scrobble` you must use an App Token generated in the
      Connections Settings
    </li>
    <li>
      Added icons to the
      <router-link to="/account">Settings</router-link>
    </li>
    <li>Update to work with backend 1.132.0</li>
    <li>Updated dependencies</li>
    <li>Improvments to the Listens Page (1.260.1)</li>
  </ul>
  <h2 class="settings-text">1.260 Updated Listens Page</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      You can now view the currently playing song on the
      <router-link to="/listens">Listens Page</router-link>
    </li>
    <li>Refactoring</li>
    <li>Update to work with backend 1.131.0</li>
  </ul>
  <h2 class="settings-text">1.259 Updated Listens Page</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Updated the
      <router-link to="/listens">Listens Page</router-link>
      with totals and album art
    </li>
    <li>Refactoring</li>
    <li>Refactoring (1.258.3)</li>
    <li>Update to work with backend 1.130.0</li>
  </ul>
  <h2 class="settings-text">1.258 Push Notifications</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added Push Notification support</li>
    <li>
      Push Notifications can be enabled, disabled, and configured in
      <router-link to="/account/notifications">
        Notifications Settings
      </router-link>
    </li>
    <li>
      Push Notifications are received when other users send you direct messages
    </li>
    <li>Push Notifications can be configured to be received in groups</li>
    <li>Update to work with backend 1.129.0</li>
  </ul>
  <h2 class="settings-text">1.257 Music Tracking Update</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added duration and playback position to the music tracking integration
    </li>
    <li>
      A list of your listens is now available on the
      <router-link to="/listens">Listens Page</router-link>
    </li>
    <li>Refactoring</li>
    <li>Switched more components to use Typescript</li>
    <li>Update to work with backend 1.128.0</li>
  </ul>
  <h2 class="settings-text">1.256 Music Tracking Integration</h2>
  <div class="settings-spacer" />
  <ul>
    <li v-markdown>
      Added support for music tracking integration with `/api/scrobble`
    </li>
    <li>
      The song you're listening too is now displayed in the users list and on
      your profile
    </li>
    <li>Character and word count are now shown in the String Processor</li>
    <li>Visual improvements</li>
    <li>Refactoring</li>
    <li>Update to work with backend 1.127.0</li>
  </ul>
  <h2 class="settings-text">1.255 Enhanced Image Uploads Page</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added an upload button to the Uploads page</li>
    <li>File size is now formatted in the Uploads page</li>
    <li>Update to work with backend 1.126.0</li>
  </ul>
  <h2 class="settings-text">1.254 Image Uploads Page</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added a new Image Uploads page</li>
    <li>You can now delete images from the Image Uploads page</li>
    <li>Update to work with backend 1.125.0</li>
  </ul>
  <h2 class="settings-text">1.253 Editing Encrypted Messages</h2>
  <div class="settings-spacer" />
  <ul>
    <li>You can now edit encrypted messages</li>
    <li>Added WebSockets for edited messages</li>
    <li>Update to work with backend 1.124.0</li>
  </ul>
  <h2 class="settings-text">1.252 String Processor Sorting</h2>
  <div class="settings-spacer" />
  <ul>
    <li>You can now sort rows in the String Processor</li>
    <li>Refactoring (1.251.3)</li>
    <li v-markdown>
      Added a Mention Quick Picker to comms activated by typing `@` (1.251.3)
    </li>
    <li>
      A lock icon is shown on the send button when sending Encrypted direct
      messages (1.251.3)
    </li>
    <li>
      The backend version number is now displayed in the
      <router-link to="/account/about">About Page</router-link>
      (1.251.3)
    </li>
    <li>Switched more components to use Typescript (1.251.2)</li>
    <li>Emoji Quick Picker now works when editing a message (1.251.1)</li>
    <li>Switched more components to use Typescript (1.251.1)</li>
  </ul>
  <h2 class="settings-text">1.251 Smoother Updates</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      BetterComms will now automatically update without requiring a hard reload
    </li>
    <li>Command or Control + Up arrow will reply to the user's last message</li>
    <li>
      Up arrow no longer edits the previous message on Windows and Linux if the
      message input contains text
    </li>
    <li>Settings is more usable on small screens and mobile</li>
    <li>
      Images stored on ElectricS01.com are now embedded in Encrypted direct
      messages
    </li>
    <li>
      Direct links to images stored on ElectricS01.com are now loaded correctly
    </li>
    <li>Refactoring</li>
    <li>
      The WebSocket now reconnects to BetterComms when disconnected (1.250.2)
    </li>
  </ul>
  <h2 class="settings-text">1.250 Reactions WebSockets</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Reactions are now updated in real time</li>
    <li>Refactoring</li>
    <li>Switched more components to use Typescript</li>
    <li>Update to work with backend 1.123.0</li>
  </ul>
  <h2 class="settings-text">1.249 String Processor</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added
      <router-link to="/string-processor">String Processor</router-link>
    </li>
  </ul>
  <h2 class="settings-text">1.248 Encrypted Messaging</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Encrypted direct messages are now available</li>
    <li>
      Encrypted direct messages require both users to have valid encryption keys
      and enable encryption in
      <router-link to="/account/security">Security Settings</router-link>
    </li>
    <li>Refactoring</li>
    <li>Update to work with backend 1.122.0</li>
    <li>Switched more components to use Typescript (1.247.1)</li>
  </ul>
  <h2 class="settings-text">1.247 Saving Encryption Keys</h2>
  <div class="settings-spacer" />
  <ul>
    <li>You can now save unsynced encryption keys</li>
    <li>Switched more components to use Typescript</li>
    <li>Refactoring</li>
    <li>Update to work with backend 1.121.0</li>
    <li>Switched more components to use Typescript (1.246.1)</li>
  </ul>
  <h2 class="settings-text">1.246 Encryption Key Importing</h2>
  <div class="settings-spacer" />
  <ul>
    <li>You can now import encryption keys from PEM files</li>
    <li>Optimised encryption performance</li>
    <li>Switched more components to use Typescript</li>
    <li>Refactoring</li>
    <li>Switched more components to use Typescript (1.245.2)</li>
    <li>Refactoring (1.245.2)</li>
    <li>Switched more components to use Typescript (1.245.1)</li>
  </ul>
  <h2 class="settings-text">1.245 Encryption Support in Safari</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Saving encryption keys is now supported in Safari</li>
    <li>
      Changed the encryption key save format, keys will need to be regenerated
      or re-imported
    </li>
    <li>Switched more components to use Typescript</li>
    <li>Refactoring</li>
  </ul>
  <h2 class="settings-text">1.244 Encryption Key Warning</h2>
  <div class="settings-spacer" />
  <ul>
    <li>A warning is now shown if your encryption keys are invalid</li>
    <li>Switched more components to use Typescript</li>
    <li>Refactoring</li>
    <li>Switched more components to use Typescript (1.243.6)</li>
    <li>Switched more components to use Typescript (1.243.5)</li>
    <li>
      The message input is now disabled when a user's encryption settings are
      incompatible (1.243.4)
    </li>
    <li>Fixed key pair loading during registration (1.243.3)</li>
    <li>Switched more components to use Typescript (1.243.3)</li>
    <li>Switched more components to use Typescript (1.243.2)</li>
    <li>Switched more components to use Typescript (1.243.1)</li>
  </ul>
  <h2 class="settings-text">1.243 Regenerating Encryption Keys</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      You can now generate new public and private keys in
      <router-link to="/account/security">Security Settings</router-link>
    </li>
    <li>Encryption requirments are now shown at the top of direct messages</li>
    <li>
      The WebSocket now attempts to reconnect if your device loses connection
      momentarily
    </li>
    <li>Imported and synced private keys are now correctly encrypted</li>
    <li>Switched more components to use Typescript</li>
    <li>Refactoring</li>
    <li>Update to work with backend 1.120.0</li>
  </ul>
  <h2 class="settings-text">1.242 Syncing Encryption Keys</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Synced encrypted private keys are now decrypted with your password when
      you log in
    </li>
    <li>
      You can now export your public and private keys in
      <router-link to="/account/security">Security Settings</router-link>
    </li>
    <li>You can now upload a new public key and encrypted private key</li>
    <li>Switched more components to use Typescript</li>
    <li>Refactoring</li>
    <li>Update to work with backend 1.119.0</li>
  </ul>
  <h2 class="settings-text">1.241 Leaving chats</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added a context menu to the Chats List</li>
    <li>You can now leave chats using the Chats List context menu</li>
    <li>You can mark a chat as read from the context menu</li>
    <li>You can edit the chat from the context menu</li>
    <li>You can copy the Chat ID from the context menu</li>
    <li>Switched more components to use Typescript</li>
    <li>Refactoring</li>
    <li>Update to work with backend 1.118.0</li>
  </ul>
  <h2 class="settings-text">1.240 Deleting Sessions</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      You can now delete sessions in
      <router-link to="/account/security">Security Settings</router-link>
    </li>
    <li>Deleting a session requires password confirmation</li>
    <li>Your current session is highlighted</li>
    <li>Switched more components to use Typescript</li>
    <li>Refactoring</li>
    <li>Update to work with backend 1.117.0</li>
    <li>
      Encrypted private keys are now correctly uploaded to the backend during
      registration (1.239.1)
    </li>
    <li>Multiple private keys per device are now supported (1.239.1)</li>
    <li>Sessions now expire after 30 days (backend 1.117.0)</li>
  </ul>
  <h2 class="settings-text">1.239 New Encryption Algorithm</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Encryption now uses X25519 for new accounts</li>
    <li>Switched more components to use Typescript</li>
    <li>Update to work with backend 1.116.0</li>
  </ul>
  <h2 class="settings-text">1.238 Change Username</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      You can now change your username in
      <router-link to="/account/account">Account Settings</router-link>
    </li>
    <li>Changing username requires password confirmation</li>
    <li>Switched more components to use Typescript</li>
    <li>Update to work with backend 1.115.0</li>
  </ul>
  <h2 class="settings-text">1.237 Chats List WebSockets</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Edited Chats are updated in real time</li>
    <li>Fixed edited messages not updating until refreshing the page</li>
    <li>Update to work with backend 1.114.0</li>
    <li>New Chats are now added to the Chats List in real time (1.236.2)</li>
    <li>Notifications are now shown for the Global chat (1.236.2)</li>
    <li>
      Added an error when creating a chat without a name or description
      (1.236.2)
    </li>
    <li>Changed the icon for group chats (1.236.1)</li>
    <li>Switched more components to use Typescript (1.236.1)</li>
    <li>Refactoring (1.236.1)</li>
  </ul>
  <h2 class="settings-text">1.236 Reactions</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Reactions can be added to messages by clicking the emoji icon</li>
    <li>Reactions are now displayed under messages</li>
    <li>Refactoring</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.235 Emoji Picker</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added an Emoji Picker to the message input</li>
    <li>Emoji Picker can be searched by name</li>
    <li>Emoji in the Emoji Picker can be selected with arrow keys</li>
    <li>The Emoji Quick Picker now scrolls automatically</li>
    <li>Refactoring</li>
    <li>Updated dependencies</li>
    <li>Offline users are now greyed out in the users list (1.234.6)</li>
    <li>Switched more code to use Typescript (1.234.6)</li>
    <li>Harden mention rendering to prevent XSS attacks (1.234.5)</li>
    <li>Switched more components to use Typescript (1.234.5)</li>
    <li>Refactoring (1.234.5)</li>
    <li>
      Ignore invalid mentions during rendering which could allow XSS attacks
      (1.234.4)
    </li>
    <li>Use vue-tsc for type checking (1.234.4)</li>
    <li>Switched more components to use Typescript (1.234.4)</li>
    <li>Added WebSocket for deleted messages (1.234.3)</li>
    <li>Messages now appear grey when deleted by others (1.234.3)</li>
    <li>Fixed Quick Switcher broken on first login (1.234.3)</li>
    <li>Switched more components to use Typescript (1.234.3)</li>
    <li>Embedded links now open in a new tab (1.234.2)</li>
    <li>Switched more components to use Typescript (1.234.2)</li>
    <li>Add Account pages to the Quick Switcher (1.234.1)</li>
    <li>Switched more components to use Typescript (1.234.1)</li>
  </ul>
  <h2 class="settings-text">1.234 Tetris Update</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Updated Tetris to 1.1</li>
    <li>Fixed Tetris score uploading</li>
    <li>You can now press escape to close the Emoji Quick Picker</li>
    <li>Start switching some components to use Typescript</li>
    <li>Refactoring</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.233 Notifications sidebar</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added a new Notifications sidebar</li>
    <li>
      Notifications are shown when you receive a friend request or are invited
      to a chat
    </li>
    <li>Refactoring</li>
    <li>
      Fix a possible error when loading a chat for the first time (1.232.2)
    </li>
    <li>Refactoring (1.232.2)</li>
    <li>
      Improved button contrast on User Profiles and the Create/Edit Chat modal
      (1.232.1)
    </li>
    <li>Changed the Home button to a Home icon (1.232.1)</li>
    <li>Refactoring (1.232.1)</li>
  </ul>
  <h2 class="settings-text">1.232 Improved Chat Creation</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Users can be added to chats during chat creation</li>
    <li>Show a list of added users when creating or updating a chat</li>
    <li>Fix adding users to chats</li>
    <li>Fix clipping chat names</li>
    <li>Refactoring</li>
    <li>Close WebSockets when logged out</li>
    <li>Update to work with backend 1.113.0</li>
    <li>Upgrade to Vite 8 (1.231.2)</li>
    <li>Updated dependencies (1.231.2)</li>
    <li>Updated dependencies (1.231.1)</li>
  </ul>
  <h2 class="settings-text">1.231 Notification Icon</h2>
  <div class="settings-spacer" />
  <ul>
    <li>The tab icon now updates with the number of unread messages</li>
    <li>The tab title also updates with the number of unread messages</li>
    <li>The tab title displays the name of the chat which you have open</li>
    <li>
      Fixed the most recent chat not loading when opening the website from a
      user link (1.230.2)
    </li>
    <li>Fixed the mobile navbar not opening (1.230.1)</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.230 Passkey authentication</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      You can now add, rename, and delete Passkeys in
      <router-link to="/account/security">Security Settings</router-link>
    </li>
    <li>Passkeys autofill in the Login page</li>
    <li>
      Revamped the Login, Register, Reset Password, and Verify Email pages
    </li>
    <li>Update to work with backend 1.111.0</li>
    <li>
      Fixed the 2FA incorrectly using SHA1 instead of SHA256 (backend 1.110.2)
    </li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.229 TonkGame 0.4.3.1.0</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Update TonkGame to the latest version</li>
    <li>Fixed the link for Non-JavaScript enabled browsers</li>
    <li>Upgrade to Vite 7</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.228 Emoji Quick Picker</h2>
  <div class="settings-spacer" />
  <ul>
    <li v-markdown>
      Added an Emoji Quick Picker to comms activated by typing `:`
    </li>
    <li v-markdown>
      New key combination to quickly change chat with `opt` or `alt` + `up` or
      `down`
    </li>
    <li>Fixed the "Scroll to bottom" button not working</li>
    <li>Changed the rounding of some corners to be more consistent</li>
    <li>Fixed the "Scroll to bottom" button's width</li>
    <li>Changed the background colour of code blocks</li>
    <li>Made mentions more distinct</li>
    <li>
      Added build date in the
      <router-link to="/account/about">About page</router-link>
    </li>
  </ul>
  <h2 class="settings-text">1.227 Image Uploading Alpha</h2>
  <div class="settings-spacer" />
  <ul>
    <li>New Experimental Image Uploading</li>
    <li>Update to work with backend 1.110.0</li>
    <li>Refactoring</li>
  </ul>
  <h2 class="settings-text">1.226 2FA Authentication</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added 2FA Authentication which can be enabled in
      <router-link to="/account/security">Security Settings</router-link>
    </li>
    <li>Update to work with backend 1.109.0</li>
    <li>Upgrade to Vite 6 (1.225.1)</li>
  </ul>
  <h2 class="settings-text">1.225 Extra Game Status information</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Game Status now shows your difficulty and score</li>
    <li>Game Status correctly shows the correct icon for each game</li>
    <li>Update to work with backend 1.108.0</li>
    <li>Update the profile page in settings (1.224.1)</li>
    <li>Fix spacers in settings (1.224.1)</li>
    <li>Bug fixes to Tetris (1.224.1)</li>
  </ul>
  <h2 class="settings-text">1.224 Game Status Update</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Game Status now shows on profile pages</li>
    <li>
      Profiles now show how long you've been playing for and your current score
      in-game
    </li>
    <li>Minor updates to profile pages</li>
    <li>Update to work with backend 1.107.0</li>
    <li>WebSockets for users being added to chats (1.223.2)</li>
    <li>Bug fix to Tetris (1.223.1)</li>
  </ul>
  <h2 class="settings-text">1.223 Tetris Update</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Updated Tetris to 0.28</li>
  </ul>
  <h2 class="settings-text">1.222 Update Notifications in the sidebar</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Update chat notifications in the</li>
    <li>Fix WebSocket failing after logging in or registering</li>
    <li>Refactor chat notifications</li>
    <li>Update to work with backend 1.106.0</li>
    <li>Fix context menus on Chrome 130 and Firefox (1.221.1)</li>
  </ul>
  <h2 class="settings-text">1.221 Login redirects</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      If a user requests a page but hasn't logged in, they will be sent to that
      page after logging in
    </li>
    <li>
      Fix chat not loading when accessing BetterComms through a user's link
    </li>
    <li>
      Support multi-line message editing and displaying correctly (1.220.2 and
      1.220.3)
    </li>
    <li>Fix Friends List buttons not refreshing the UI (1.220.1)</li>
  </ul>
  <h2 class="settings-text">1.220 Friends List updates</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Show user's profile pictures on the Friends UI</li>
    <li>Clean up Friends UI</li>
  </ul>
  <h2 class="settings-text">1.219 New Blog Post</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Updated the
      <router-link to="/blog">Blog Page</router-link>
      and made it publicly viewable
    </li>
    <li>
      Created the
      <router-link to="/blog/whats-been-happening">Third Blog Post</router-link>
    </li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.218 Home Page updates</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Updated the home page</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.217 Planit on the Home Page</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added
      <router-link to="/planit">Planit</router-link>
      to the
      <router-link to="/">Home Page</router-link>
    </li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.216 Multi-line inputs</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added multi-line inputs to user descriptions and messaging</li>
  </ul>
  <h2 class="settings-text">1.215 Tetris Scores</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Improved Tetris Score saving</li>
    <li>Your Ultra Nightmare Score is now Displayed</li>
    <li>Fixed Tetris Scores showing incorrectly on your profile in settings</li>
    <li>Update to work with backend 1.105.0</li>
  </ul>
  <h2 class="settings-text">1.214 Tetris Update</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Updated Tetris to 0.27</li>
  </ul>
  <h2 class="settings-text">1.213 More Game Status</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Your status in BetterComms will now change when playing all games on
      ElectricS01.com
    </li>
    <li>Update to work with backend 1.104.0</li>
  </ul>
  <h2 class="settings-text">1.212 Game Status</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Your status in BetterComms will now change when playing Tetris on
      ElectricS01.com
    </li>
    <li>Update to work with backend 1.103.0</li>
  </ul>
  <h2 class="settings-text">1.211 Home Page updates and big fixes</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added TPU and TPU Mac to the Home Page</li>
    <li>Fixed error messages with BetterComms</li>
  </ul>
  <h2 class="settings-text">1.210 UI Updates</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added BetterComms to the Home Page</li>
    <li>Update to animations on all pages</li>
  </ul>
  <h2 class="settings-text">1.209 UI Updates</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Updates to New UI</li>
    <li>Update to Tetris score syncing</li>
  </ul>
  <h2 class="settings-text">1.208 Friends List</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added a friends list which shows all incoming, outgoing, and accepted
      friends
    </li>
    <li>Update to work with backend 1.102.0</li>
  </ul>
  <h2 class="settings-text">1.207 Backend Server Name</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Display Backend Server Name in the
      <router-link to="/account/about">About Page</router-link>
    </li>
    <li>Add browser titles to all pages</li>
    <li>Refactor file paths</li>
  </ul>
  <h2 class="settings-text">1.206 Bug fixes</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Add padding and change colour of mentions</li>
    <li>Add tooltips to navbar items</li>
    <li>Hide user status when they're offline</li>
    <li>Add "Copy User ID" to user context menu</li>
  </ul>
  <h2 class="settings-text">1.205 Bug fixes</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Update context menus to work on Chromium 124+</li>
    <li>Fix message contents not updating when edited</li>
    <li>Update to work with backend 1.101.0</li>
    <li>
      Fix WebSocket adding new messages in the wrong chats (1.204.4 and 1.204.5)
    </li>
    <li>Fix pinned messages sidebar breaking "Scroll to bottom" (1.204.4)</li>
    <li>Fix new background image (1.204.1, 1.204.2, and 1.204.3)</li>
    <li>Updated dependencies (1.204.2)</li>
  </ul>
  <h2 class="settings-text">1.204 New UI</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Updated the UI of the Home Page to match the rest of my websites</li>
  </ul>
  <h2 class="settings-text">1.203 TonkGame 0.4.3.0.0</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Update TonkGame to the latest version</li>
  </ul>
  <h2 class="settings-text">1.202 Users list WebSockets</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added WebSockets to the users list</li>
    <li>Fixed bug with duplicated users in the users list</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.201 New Blog Updates</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Updated the
      <router-link to="/blog">Blog Page</router-link>
      and added it to the navbar
    </li>
    <li>
      Created the
      <router-link to="/blog/learning-rust">Second Blog Post</router-link>
    </li>
    <li>
      Added
      <router-link to="/scheduler">BetterScheduler</router-link>
      to the
      <router-link to="/">Home Page</router-link>
    </li>
    <li>Upgrade to Vite PWA to 0.18.0</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.200 Blog</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Created
      <router-link to="/blog">Blog</router-link>
    </li>
    <li>
      Created
      <router-link to="/blog/first-post">First Blog Post</router-link>
    </li>
    <li>Refactoring</li>
    <li>Update PWA manifest</li>
    <li>Include more assets with PWA</li>
    <li>Updated dependencies</li>
    <li>Bug fixes (1.199.1 and 1.199.2)</li>
    <li>Updated dependencies (1.199.2)</li>
  </ul>
  <h2 class="settings-text">1.199 New Messages</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      You can now see the number of new messages in a chat in the Chats List
    </li>
    <li>
      Added descriptions to Allow Encrypted direct messages and Save your
      Encrypted Private Key in
      <router-link to="/account/security">Security Settings</router-link>
      (1.198.1)
    </li>
    <li>Update to work with backend 1.99.0</li>
    <li>Bug fixes (1.198.1)</li>
    <li>Updated dependencies (1.198.1)</li>
  </ul>
  <h2 class="settings-text">1.198 Encryption</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      When you create an account, a public-private keypair will be generated and
      saved to your account
    </li>
    <li>Your private key will be encrypted by your password</li>
    <li>
      Added Allow Encrypted direct messages in
      <router-link to="/account/security">Security Settings</router-link>
    </li>
    <li>
      Added Save your Encrypted Private Key in
      <router-link to="/account/security">Security Settings</router-link>
    </li>
    <li>Update to work with backend 1.98.0</li>
    <li>Bug fixes</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.197 Pinned Messages</h2>
  <div class="settings-spacer" />
  <ul>
    <li>You can now pin your own messages</li>
    <li>Icon updates</li>
    <li>Update to use bun</li>
    <li>Update to work with backend 1.97.0</li>
    <li>Bug fixes (1.196.1)</li>
    <li>Bug fixes</li>
    <li>Updated dependencies</li>
    <li>Refactoring</li>
  </ul>
  <h2 class="settings-text">1.196 Admin updates</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Updated admin analytics</li>
    <li>Context menus now close when you click off them</li>
    <li>Update to work with backend 1.94.0</li>
    <li>Fix ESLint (1.195.1)</li>
    <li>Bug fixes (1.195.1)</li>
    <li>Bug fixes</li>
    <li>Refactoring (1.195.1)</li>
  </ul>
  <h2 class="settings-text">1.195 Add users to chats</h2>
  <div class="settings-spacer" />
  <ul>
    <li>You can now add users to a chat using their username</li>
    <li>Update to work with backend 1.93.0</li>
    <li>Fix invalid mentions causing errors</li>
    <li>Other bug fixes</li>
    <li>Refactoring</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.194 Create DMs with anyone</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      You can now create a Direct Message with anyone using the "Create Chat"
      menu
    </li>
    <li>Update to work with backend 1.92.0</li>
    <li>Fix Chat Creation (1.193.2 and 1.193.3)</li>
    <li>Bug fixes (1.193.1)</li>
    <li>Bug fixes</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.193 Offline users</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Users are now sent offline when they close BetterComms</li>
    <li>Offline users now become online when they open BetterComms</li>
    <li>Online and offline users now update on the users sidebar</li>
    <li>BetterComms should load faster now</li>
    <li>Update to work with backend 1.90.0</li>
    <li>Refactoring</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.192 WebSockets</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added WebSockets so you don't need to refresh the page to see new messages
    </li>
    <li>Update ESLint to be more strict</li>
    <li>Fix ESLint (1.191.1)</li>
    <li>Update to work with backend 1.89.0</li>
    <li>Bug fixes</li>
    <li>Refactoring</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.191 Logout everywhere</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added
      <router-link to="/scheduler">/scheduler link</router-link>
    </li>
    <li>
      Added Sign out everywhere in
      <router-link to="/account/security">Security Settings</router-link>
    </li>
    <li>Logging out will now delete your session</li>
    <li>Sessions updates</li>
    <li>Upgrade to Vite 5</li>
    <li>UI cleanup</li>
    <li>Bug fixes</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.190 Sessions</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Quick Switcher now works offline or without being logged in (1.189.2 and
      1.189.2)
    </li>
    <li>
      Added Sessions in
      <router-link to="/account/security">Security Settings</router-link>
    </li>
    <li>
      The date and time when a message was edited can now be seen by hovering
      over the "(edited)" text next to the message
    </li>
    <li>Fixed context menus going off the screen</li>
    <li>Bug fixes</li>
    <li>Refactoring</li>
  </ul>
  <h2 class="settings-text">1.189 Logout button</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added a logout button in
      <router-link to="/account/account">Account Settings</router-link>
    </li>
    <li>
      Added
      <router-link to="/account/security">Security Settings</router-link>
    </li>
    <li>Bug fixes</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.188 Quick Switcher updates</h2>
  <div class="settings-spacer" />
  <ul>
    <li>You can now press on Quick Switcher items</li>
    <li>Updates to "New Messages" status indicator</li>
    <li>Bug fixes</li>
  </ul>
  <h2 class="settings-text">1.187 Quick Switcher communications updates</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Your chats are now shown in the Quick Switcher</li>
    <li>Bug fixes</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.186 Quick Switcher History</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Your most switched pages will be sorted to the top of the quick switcher
    </li>
    <li>Bug fixes</li>
    <li v-markdown>Finish switch to `script setup`</li>
  </ul>
  <h2 class="settings-text">1.185 Quick Switcher updates</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Quick Switcher history will now be saved</li>
    <li>Experimental fix for context menus</li>
    <li>Fixes to the "New Messages" status indicator</li>
    <li>Fix to CSS on homepage</li>
    <li v-markdown>Switched more code to `script setup`</li>
  </ul>
  <h2 class="settings-text">1.184 Quick Switcher Added</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added Quick Switcher</li>
    <li>
      Added an option to not save Quick Switcher history online in
      <router-link to="/account/privacy">Privacy Settings</router-link>
    </li>
    <li>Added a button to clear your Quick Switcher history</li>
    <li>
      Added
      <router-link to="/mapit">/mapit link</router-link>
    </li>
    <li v-markdown>Switched more code to `script setup`</li>
    <li v-markdown>Remove `VueAxios` as a dependency</li>
    <li>Refactoring</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.183 Changelog Added</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added changelog</li>
    <li>Added "New Messages" status indicator</li>
    <li>Fixed issue with search</li>
    <li>Fixed issue with changing status message</li>
    <li>Support for TypeScript backend 1.83.0</li>
    <li v-markdown>Switched more code to `script setup`</li>
    <li>Refactoring</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.182 Tetris Update</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Updated Tetris to 0.25</li>
  </ul>
  <h2 class="settings-text">1.181 Tetris Update</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Updated Tetris to 0.24</li>
    <li>Bug fixes</li>
    <li v-markdown>Switched more code to `script setup`</li>
    <li>Refactoring</li>
  </ul>
  <h2 class="settings-text">1.180 PWA updates</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Set a theme colour for PWAs</li>
    <li>Update PWA manifest</li>
    <li v-markdown>Switched more code to `script setup`</li>
    <li>Refactoring</li>
  </ul>
  <h2 class="settings-text">1.179 Refactoring and Bug fixes</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Bug fixes</li>
    <li v-markdown>Switched more code to `script setup`</li>
    <li>Refactoring</li>
  </ul>
  <h2 class="settings-text">1.178 Embed Previews</h2>
  <div class="settings-spacer" />
  <ul>
    <li>You can now click on an Embed to show a larger preview</li>
    <li>Bug fixes</li>
    <li v-markdown>Switched more code to `script setup`</li>
    <li>Refactoring</li>
  </ul>
  <h2 class="settings-text">1.177 Refactoring</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Bug fixes</li>
    <li v-markdown>Switched some code to `script setup`</li>
    <li>Refactoring</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.176 Add users to chats</h2>
  <div class="settings-spacer" />
  <ul>
    <li>You can now add users to chats</li>
    <li>Bug fixes</li>
    <li>Refactoring</li>
    <li>Update to work with backend 1.81.0</li>
  </ul>
  <h2 class="settings-text">1.175 Collider Update</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Update Collider to latest version</li>
  </ul>
  <h2 class="settings-text">1.174 User Profile Links</h2>
  <div class="settings-spacer" />
  <ul>
    <li v-markdown>
      Users can now share their User Profile with the new `/user/:id` route
    </li>
  </ul>
  <h2 class="settings-text">1.173 Removing users from chats</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Owners may now remove users from their chats</li>
    <li>Sort chat's users when the chat loads</li>
    <li>Refactor messages</li>
    <li>Update to work with backend 1.80.0</li>
  </ul>
  <h2 class="settings-text">1.172 Bug fix for Collider</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Collider will now resize to fit in your browser window</li>
  </ul>
  <h2 class="settings-text">1.171 Bug fix for Tetris</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Tetris will now correctly resize to fit in your browser window</li>
  </ul>
  <h2 class="settings-text">1.170 Add my new game, Collider</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added Collider</li>
    <li>
      Added
      <router-link to="/collider">/collider link</router-link>
    </li>
  </ul>
  <h2 class="settings-text">1.169 Tetris</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Tetris will now resize to fit in your browser window</li>
  </ul>
  <h2 class="settings-text">1.168 Users list Context Menu</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added a context menu when you right-click on a user in the users list
    </li>
    <li>Mentions now show the user's username</li>
    <li>Refactor the users list</li>
    <li>Update to work with backend 1.79.0</li>
  </ul>
  <h2 class="settings-text">1.167 UX updates</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Changed the rounding of some corners to be more consistent</li>
    <li>Fix creating chats</li>
  </ul>
  <h2 class="settings-text">1.166 Fixed clickable mentions</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Clicking a mention now properly shows the user's profile page</li>
    <li>Improve error messages</li>
    <li>Refactoring</li>
  </ul>
  <h2 class="settings-text">1.165 Clickable mentions</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Clicking a mention now shows the user's profile page</li>
    <li>Refactoring</li>
  </ul>
  <h2 class="settings-text">1.164 Non-JavaScript browser link</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added a link to access the website without JavaScript enabled</li>
  </ul>
  <h2 class="settings-text">1.163 TonkGame 0.4.2.10.0</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Update TonkGame to the latest version</li>
  </ul>
  <h2 class="settings-text">1.162 TonkGame 0.4.2.9.2</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Update TonkGame to the latest version</li>
  </ul>
  <h2 class="settings-text">1.161 TonkGame 0.4.2.9.0</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Update TonkGame to the latest version</li>
  </ul>
  <h2 class="settings-text">1.160 TonkGame and Tetris descriptions</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added description messages to
      <router-link to="/tonkgame">TonkGame</router-link>
      and
      <router-link to="/tetris">Tetris</router-link>
    </li>
  </ul>
  <h2 class="settings-text">1.159 Mapit on the Home Page</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added
      <router-link to="/mapit">Mapit</router-link>
      to the
      <router-link to="/">Home Page</router-link>
    </li>
  </ul>
  <h2 class="settings-text">1.158 Refactoring</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Refactoring</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.157 Factorials Calculator</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added factorial support to the
      <router-link to="/calculator">Calculator</router-link>
    </li>
    <li>Refactoring</li>
  </ul>
  <h2 class="settings-text">1.156 Parentheses Calculator</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Support parentheses in the
      <router-link to="/calculator">Calculator</router-link>
    </li>
  </ul>
  <h2 class="settings-text">1.155 Negative Exponent Calculator</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Support negative exponents in the
      <router-link to="/calculator">Calculator</router-link>
    </li>
  </ul>
  <h2 class="settings-text">1.154 Negative Numbers Calculator</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Support negative numbers in the
      <router-link to="/calculator">Calculator</router-link>
    </li>
  </ul>
  <h2 class="settings-text">1.153 UI Cleanup</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Fix Chats List direct message width</li>
    <li>Refactoring</li>
  </ul>
  <h2 class="settings-text">1.152 Account Profile page improvments</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Status message can now be edited in the
      <router-link to="/account/profile">Account Profile page</router-link>
    </li>
    <li>
      Account created date and Tetris scores are now displayed in the
      <router-link to="/account/profile">Account Profile page</router-link>
    </li>
    <li>Refactoring</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.151 Edit Profile Bannars</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Profile bannars can now be edited in the
      <router-link to="/account/profile">Account Profile page</router-link>
    </li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.150 Dependency Updates</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.149 Edit Profile Pictures</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Profile pictures can now be edited in the
      <router-link to="/account/profile">Account Profile page</router-link>
    </li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.148 TonkGame 0.4.2.7</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Update TonkGame to the latest version</li>
  </ul>
  <h2 class="settings-text">1.147 Performance improvements</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Updated to use new backend APIs</li>
    <li>Update to work with backend 1.74.0</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.146 Home Page updates</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Update Home Page descriptions</li>
  </ul>
  <h2 class="settings-text">1.145 Direct Messages</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      You can now press "Send Message" on a user's profile to send them a direct
      message
    </li>
    <li>Refactoring</li>
    <li>Update to work with backend 1.72.0</li>
  </ul>
  <h2 class="settings-text">1.144 Rename to BetterComms</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Renamed the site to BetterComms</li>
    <li>You can now edit chat settings after creation</li>
    <li>Chat deletion has been moved to inside the chat settings menu</li>
    <li>Refactoring</li>
    <li>Update to work with backend 1.71.0</li>
  </ul>
  <h2 class="settings-text">1.143 Create Chats</h2>
  <div class="settings-spacer" />
  <ul>
    <li>You can now create chats with a title, description, and icon</li>
    <li>Hardened icon link security</li>
    <li>Refactoring</li>
    <li>Update to work with backend 1.68.0</li>
  </ul>
  <h2 class="settings-text">1.142 Chats List</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added a list of chats the the sidebar sorted by last message</li>
    <li>Chats can be created and deleted from the sidebar</li>
    <li>Update to work with backend 1.67.0</li>
  </ul>
  <h2 class="settings-text">1.141 Improved loading behaviour</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Embeds no longer shift the scrolling of the chat</li>
    <li>Fixed loading on the verify page</li>
  </ul>
  <h2 class="settings-text">1.140 Email verification</h2>
  <div class="settings-spacer" />
  <ul>
    <li>An email verification link will be sent to all new users</li>
    <li>
      Verification status is shown in
      <router-link to="/account/account">Account Settings</router-link>
    </li>
    <li>
      A verification link can be resent in
      <router-link to="/account/account">Account Settings</router-link>
    </li>
    <li>Update to work with backend 1.66.0</li>
  </ul>
  <h2 class="settings-text">1.139 Profile Settings</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added a new
      <router-link to="/account/profile">Profile Settings</router-link>
      page
    </li>
  </ul>
  <h2 class="settings-text">1.138 Responsive Chat UI</h2>
  <div class="settings-spacer" />
  <ul>
    <li>The chat UI is now responsive and works on mobile devices</li>
    <li>Refactoring</li>
  </ul>
  <h2 class="settings-text">1.137 Loading Improvements</h2>
  <div class="settings-spacer" />
  <ul>
    <li>"Welcome to" text is now hidden whilst loading</li>
  </ul>
  <h2 class="settings-text">1.136 Chat Title</h2>
  <div class="settings-spacer" />
  <ul>
    <li>The title of the chat is now shown at the top of the chat</li>
    <li>
      The verification requirement for the chat is also shown at the top of the
      chat
    </li>
  </ul>
  <h2 class="settings-text">1.135 Chats List</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Added the Chats List</li>
    <li>The Chats List can be toggled on and off</li>
    <li>Refactoring</li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.134 Admin Settings</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added
      <router-link to="/account/admin">Admin Settings</router-link>
    </li>
    <li>
      Added Account ID in
      <router-link to="/account/account">Account Settings</router-link>
    </li>
    <li>Updated dependencies</li>
  </ul>
  <h2 class="settings-text">1.133 Feedback form</h2>
  <div class="settings-spacer" />
  <ul>
    <li>
      Added a Feedback form in
      <router-link to="/account">Settings</router-link>
    </li>
  </ul>
  <h2 class="settings-text">1.132 Admin Settings</h2>
  <div class="settings-spacer" />
  <ul>
    <li>Started work on Admin Settings</li>
  </ul>
</template>
