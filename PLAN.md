# PLAN.md - Activepieces MCP Klaviyo Bounty Plan

## Goal
Build a Klaviyo piece that satisfies the Activepieces Klaviyo bounty scope and can be exposed as MCP tools through Activepieces MCP server flows.

## Source of Truth
- Bounty scope (actions + triggers): https://github.com/activepieces/activepieces/issues/8284
- Activepieces MCP trigger piece implementation (latest main):
  - https://github.com/activepieces/activepieces/blob/main/packages/pieces/community/mcp/src/lib/triggers/mcp-tool.ts
  - https://github.com/activepieces/activepieces/blob/main/packages/server/api/src/app/mcp/mcp-service.ts
- Klaviyo reference endpoints (official docs): https://developers.klaviyo.com/en/reference

## Required Klaviyo Endpoints (Mapped to Bounty)

### Actions
1. `Create Profile`
- `POST /api/profiles`
- Optional query: `additional-fields[profile]=subscriptions,predictive_analytics`

2. `Update Profile`
- `PATCH /api/profiles/{profile_id}`
- Optional query: `additional-fields[profile]=subscriptions,predictive_analytics`

3. `Add Profile to List`
- `POST /api/lists/{list_id}/relationships/profiles`

4. `Create List`
- `POST /api/lists`

5. `Find List by Name`
- `GET /api/lists?filter=...&page[size]=...&sort=...`
- Optional include: `include=flow-triggers,tags`

6. `Find Profile by Email/Phone`
- `GET /api/profiles?filter=equals(email,"...")`
- `GET /api/profiles?filter=equals(phone_number,"...")`

7. `Find Tag by Name`
- `GET /api/tags?filter=...&page[size]=...&sort=...`

8. `Remove Profile from List`
- `DELETE /api/lists/{list_id}/relationships/profiles`

9. `Subscribe Profile`
- `POST /api/profile-subscription-bulk-create-jobs`

10. `Unsubscribe Profile`
- `POST /api/profile-subscription-bulk-delete-jobs`

### Triggers
11. `New Profile` (Polling)
- `GET /api/profiles?filter=greater-than(created,<iso_ts>)&page[size]=100&sort=created`
- Follow pagination via `links.next` + `page[cursor]`

12. `Profile Added to List/Segment` (Polling)
- List mode: `GET /api/lists/{list_id}/profiles?page[size]=100&sort=created`
- Segment mode: `GET /api/segments/{segment_id}/profiles?page[size]=100&sort=created`
- Follow pagination via `links.next` + `page[cursor]`

## Supporting Endpoints (UI dropdowns / validation)
- `GET /api/lists`
- `GET /api/segments`
- `GET /api/profiles`
- `GET /api/lists/{list_id}/profiles`

## Auth + Headers
- OAuth authorize: `https://www.klaviyo.com/oauth/authorize`
- OAuth token: `https://a.klaviyo.com/oauth/token`
- Required header baseline:
  - `Authorization: Bearer <access_token>`
  - `accept: application/vnd.api+json`
  - `revision: <pinned_revision>`

## Recommended Scopes
- `profiles:read`, `profiles:write`
- `lists:read`, `lists:write`
- `tags:read`, `segments:read`
- `subscriptions:read`, `subscriptions:write`
- `events:read`, `events:write` (optional if event features are added)

## Activepieces MCP Alignment
- In current Activepieces architecture, MCP tools are exposed by:
  1. Building a flow whose trigger is `@activepieces/piece-mcp` trigger `mcp_tool`
  2. Calling piece actions (Klaviyo actions) inside that flow
  3. Activepieces MCP server dynamically registers that flow as `server.tool(...)`

## Definition of Done
- All 10 actions + 2 triggers implemented and testable in piece UI
- OAuth connection works with required scopes
- Pagination and filtering tested
- 401/403/429/5xx error handling implemented
- `nx build` and lint pass for the piece package
- Piece actions are callable from MCP via an MCP-triggered flow

## Risk Notes
- Klaviyo API revision header changes can break behavior; pin and periodically refresh
- Subscription endpoints are async job-based; response handling should expose job IDs
- Polling triggers must dedupe correctly to avoid duplicate runs
