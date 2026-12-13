#!/usr/bin/env bash
# Usage: PW=your-admin-password ./scripts/api-test.sh http://localhost:3000
B=${1:-http://localhost:3000}; PW=${PW:-test-password-123}; O="Origin: $B"; J="content-type: application/json"; CJ=$(mktemp); fail=0
t(){ local name="$1" want="$2" got="$3"; if [ "$got" = "$want" ]; then echo "PASS $got  $name"; else echo "FAIL $got (wanted $want)  $name"; fail=1; fi; }
c(){ curl -s -o /dev/null -w %{http_code} "$@"; }
for r in / /register /about /activities /team /contact /login /sitemap.xml /robots.txt /icon.png; do t "GET $r" 200 "$(c $B$r)"; done
t "GET /nope" 404 "$(c $B/nope)"
t "GET /admin without login redirects" 307 "$(c $B/admin)"
t "PUT content without login" 401 "$(c -X PUT $B/api/admin/content)"
t "POST upload without login" 401 "$(c -X POST $B/api/admin/upload)"
t "DELETE messages without login" 401 "$(c -X DELETE $B/api/admin/messages)"
t "POST login, wrong password" 401 "$(c -H "$O" -H "$J" -d '{"password":"wrong-pass-xx"}' $B/api/auth/login)"
t "POST login, no Origin" 403 "$(c -H "$J" -d '{"password":"x"}' $B/api/auth/login)"
t "POST login, correct password" 200 "$(c -c $CJ -H "$O" -H "$J" -d "{\"password\":\"$PW\"}" $B/api/auth/login)"
t "GET /admin with login" 200 "$(c -b $CJ $B/admin)"
t "POST upload signature" 200 "$(c -b $CJ -H "$O" -X POST $B/api/admin/upload)"
curl -s -b $CJ $B/admin >/dev/null
t "POST contact, valid" 200 "$(c -H "$O" -H "$J" -d '{"name":"Test User","email":"a@b.co","subject":"Hello","message":"Testing the contact form now."}' $B/api/contact)"
t "POST contact, invalid" 400 "$(c -H "$O" -H "$J" -d '{"name":"x"}' $B/api/contact)"
t "POST contact, no Origin" 403 "$(c -H "$J" -d '{}' $B/api/contact)"
t "POST contact, honeypot" 200 "$(c -H "$O" -H "$J" -d '{"website":"spam"}' $B/api/contact)"
CONTENT_JSON=$(mktemp); node --experimental-strip-types --no-warnings -e "import('./lib/seed.ts').then(m=>require('fs').writeFileSync('$CONTENT_JSON',JSON.stringify(m.seed)))"
t "PUT content valid (saves the default content)" 200 "$(c -b $CJ -H "$O" -H "$J" -X PUT -d @"$CONTENT_JSON" $B/api/admin/content)"
rm -f "$CONTENT_JSON"
R='{"name":"Test User","email":"a@b.co","phone":"9876543210","branch":"COMPS","year":"TE (3rd year)","event":"Olympia","note":""}'
t "POST register, valid" 200 "$(c -H "$O" -H "$J" -d "$R" $B/api/register)"
t "POST register, invalid" 400 "$(c -H "$O" -H "$J" -d '{"name":"x"}' $B/api/register)"
t "POST register, no Origin" 403 "$(c -H "$J" -d "$R" $B/api/register)"
t "DELETE registration without login" 401 "$(c -X DELETE "$B/api/admin/registrations?id=x")"
t "DELETE registration (unknown id)" 200 "$(c -b $CJ -H "$O" -X DELETE "$B/api/admin/registrations?id=00000000-0000-0000-0000-000000000000")"
t "PUT content invalid" 400 "$(c -b $CJ -H "$O" -H "$J" -X PUT -d '{"bad":1}' $B/api/admin/content)"
t "PUT content cross-origin" 403 "$(c -b $CJ -H "Origin: https://evil.example" -H "$J" -X PUT -d '{}' $B/api/admin/content)"
t "DELETE message (unknown id)" 200 "$(c -b $CJ -H "$O" -X DELETE "$B/api/admin/messages?id=00000000-0000-0000-0000-000000000000")"
t "POST logout" 200 "$(c -b $CJ -H "$O" -X POST $B/api/auth/logout)"
rm -f $CJ; exit $fail
