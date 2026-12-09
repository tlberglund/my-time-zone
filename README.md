# My Time Zone

A tiny HTTP API that tells the caller what time zone they are in, based on
their IP address.

Its purpose is to be easily parsable by an embedded system with limited string
processing resources: no JSON, no headers to inspect, just three
newline-terminated lines of plain text.

## API

`GET /timezone`

```
America/Denver
-420
false
```

1. IANA time zone name
2. Current offset from UTC, in minutes
3. Whether daylight saving time is currently in effect (`true` or `false`)

Errors return a non-200 status with a one-line plain-text message:

- `503`: the time zone could not be determined (e.g. running locally)
- `500`: the detected time zone was not recognized

## How it works

It is a Next.js app deployed on Vercel. Vercel geolocates each request and adds an
`x-vercel-ip-timezone` header. The route handler in `app/timezone/route.js` reads
that header and computes the offset and DST status with Luxon.

## Development

```sh
npm install
npm run dev
curl -H 'x-vercel-ip-timezone: America/Denver' localhost:3000/timezone
```

Locally there is no geolocation, so set the header yourself as shown above.
