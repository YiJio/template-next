/*

pages, hooks and contexts import from here ONLY.
pick where data comes from by changing these lines, then delete the other folders:

* './mock'      fake auth for building UI
* './rest'      this app's own app/api routes, or template-node / template-nest
* './firebase'  Firebase Auth + Firestore
* './supabase'  Supabase Auth + Postgres

*/

export { authService } from './mock';
export { itemsService } from './rest';
