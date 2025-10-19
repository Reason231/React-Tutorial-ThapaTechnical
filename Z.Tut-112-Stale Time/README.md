## Stale Time
- It fixed the problem of gcTime

## problem of gcTime
- The problem of gcTime => The problem is that, while the data is already in local cache, it still call the api when you click on the FetchRQ navlink.

## Solved by stallTime
- Even if you click on the FetchRQ navlink, it will not call the api data as the data is already is presented in the cache.

## Explanation
[!Alt](./public/1.png)

## Code 
- Code is written in "FetchNewMethod.jsx"

## Result
1. From the image, we can see that data is fresh for 10sec after that it will be stale
[!Alt](./public/2.png)

2. Go to network tab, and continuously click on home and FetchRQ navLink,you will see only one api call
- After 5 sec, you will see another api call after clicking on FetchRQ