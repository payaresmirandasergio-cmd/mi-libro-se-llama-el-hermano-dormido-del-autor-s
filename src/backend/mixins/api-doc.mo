mixin () {
  public query func getApiDoc() : async Text {
    "# Backend API — NO DESPIERTES AL HERMANO DORMIDO\n" #
    "\n" #
    "This canister is the backend for the mobile game \"NO DESPIERTES AL HERMANO DORMIDO\". The game itself (levels, objects, sounds, scoring) runs entirely in the browser; this canister provides the shared platform services: role-based access control and the Caffeine Data Intelligence (OQL) query surface.\n" #
    "\n" #
    "## Public methods\n" #
    "\n" #
    "### `schema() : query -> (text)`\n" #
    "Returns the OQL schema as JSON. The schema currently declares **no entities** (`entities = []`), so it reports an empty table list. Safe to call repeatedly; read-only.\n" #
    "\n" #
    "### `execute(query : text) : query -> (text)`\n" #
    "Runs an OQL query (JSON) against the exposed entities and returns the result rows as JSON. Because no entities are exposed, any query returns an empty result set. Read-only; safe to retry.\n" #
    "\n" #
    "### `assignCallerUserRole(user : principal, role : variant { admin; user; guest })`\n" #
    "Assigns a role to a principal. Only an existing admin may call it; a non-admin caller is rejected with a trap. This is an update call and persists state.\n" #
    "\n" #
    "### `getCallerUserRole() : query -> (variant { admin; user; guest })`\n" #
    "Returns the role of the calling principal. An unregistered caller receives `guest`. Read-only.\n" #
    "\n" #
    "### `isCallerAdmin() : query -> (bool)`\n" #
    "Returns `true` when the calling principal has the `admin` role, otherwise `false`. Read-only.\n" #
    "\n" #
    "### `_initialize_access_control()`\n" #
    "One-time bootstrap: the first signed-in caller to invoke it becomes `admin`; later callers receive `user`. Calling it again after initialization does not change existing roles. Update call.\n" #
    "\n" #
    "### `_internet_identity_sign_in_start()` / `_internet_identity_sign_in_finish(...)`\n" #
    "Internet Identity sign-in helpers used by the frontend. They establish the caller's identity for subsequent calls.\n" #
    "\n" #
    "### `getApiDoc() : query -> (text)`\n" #
    "Returns this document as Markdown. Static text; read-only and safe to retry.\n" #
    "\n" #
    "## Authentication and identity\n" #
    "\n" #
    "- The app's frontend signs users in with Internet Identity and pins a derivation origin, published at `/.well-known/ii-derivation-origin` when available. An agent already holding the user's Internet Identity authorization must derive the per-app principal against that origin (for example `icp identity link web <name> --app <host>`).\n" #
    "- Such a delegation acts with the user's full authority in this app until it expires.\n" #
    "- Registration happens only when a caller signs in through the app's own frontend. A principal that never did so is unregistered even if it belongs to the app's owner, and a principal derived against a different origin is a different principal than the one the frontend registered.\n" #
    "- A direct API caller must call `_initialize_access_control` once as a signed-in caller before relying on role-guarded calls. The first initializer becomes `admin`; subsequent callers become `user`.\n" #
    "- Unregistered or anonymous callers receive `guest` from `getCallerUserRole`, `false` from `isCallerAdmin`, and are rejected (trap) by `assignCallerUserRole`.\n" #
    "\n" #
    "## Units and encoding\n" #
    "\n" #
    "- All values cross the boundary as Candid. Roles are the variant `{ admin; user; guest }`.\n" #
    "- Principals are Candid `principal` values; text forms are the standard principal text encoding.\n" #
    "- OQL `schema` and `execute` payloads are JSON encoded as `text`.\n" #
    "- No timestamps or numeric units are currently exposed.\n" #
    "\n" #
    "## Lifecycle and polling\n" #
    "\n" #
    "- `schema` and `execute` are queries: they return immediately and never change state.\n" #
    "- Role changes take effect on the next call; there is no asynchronous job to poll.\n" #
    "\n" #
    "## Mutation retry safety\n" #
    "\n" #
    "- `assignCallerUserRole` is idempotent for the same `(user, role)` pair: repeating it leaves the same role.\n" #
    "- `_initialize_access_control` is safe to call more than once; only the first call assigns `admin`.\n" #
    "- Query methods are read-only and safe to retry freely.\n" #
    "\n" #
    "## Errors and gotchas\n" #
    "\n" #
    "- `assignCallerUserRole` traps for non-admin callers; the frontend sees an opaque reject.\n" #
    "- `execute` returns an empty result set because no entities are exposed; this is expected, not an error.\n" #
    "- Anonymous callers are always `guest` and cannot assign roles."
  };
};
