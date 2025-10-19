## gcTime - Garbage Collection Time
[!Alt](./public/1.png)
- Only theory and code is written in "FetchNewMethod.jsx"
- Practical demo is given in yt video.

## Easy understanding of gcTime
- Think like you have 2 api data in database.
- At first, you have fetched the 2 api data, so 2 data is already in the local cache.
- After that, you add 1 more api data in database, which makes total 3 data in database.
- When you go to the "FetchRQ" page which contains the API data, the 2 data will be preloaded as it was stored in cache while the browser is still calling the api to fetch the new data.
- Note: The problem is that, while the data is already is local cache, it still call the api while clicking on the same "FetchRQ" navlink.

## Demo
- Go to network tab
- Click on "FetchRQ" navbar, it will call the api.
- After that, click on "Home".
- Again, click on "FetchRQ" navbar, it will call the api again, which is unnecessary as the data's are the previous local stored cache one.
- In the next video, stale time will fix this unwanted api call.