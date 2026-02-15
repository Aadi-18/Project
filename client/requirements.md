## Packages
socket.io-client | Real-time bi-directional communication

## Notes
Backend should provide a socket.io server at the same origin
API endpoints:
- GET /api/messages (history)
- POST /api/messages (send message)
Socket events:
- emit 'join': { username }
- emit 'message': { username, content }
- on 'message': { id, username, content, timestamp }
- on 'user_list': string[] (list of online users)
