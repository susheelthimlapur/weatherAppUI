Hello.

To build this app I am using react - TS on the frontend,
Node, Express on backend to handle api
i am using MongoDB for the database

Libraries used in the project:

1. Nodemon - It will restart the web server if there any code changes
2. tailwindcss - For styling (although i didnt style much)
3. daisyUI - I reused all the UI components and modified to my needs
4. Mongoose - To talk to DB
5. axios - To perform CRUD operations

By running "npm i" all the packages will be installed and will be able to run locally.

To have the same app on IOS and andriod we can write the UI using React Native and make api to the existing end points

Data - I used AI to regerate dummy data for Houston zipcode - 77001 to 77020
Inserted this dummy data in MongoDB
If we try any other zipcode app will throw an error.

---

Python code:

Using brute approach to solve the problem will be costly as we have to either sort or place the number in the right place

1. brute force

def minCost(ropes):
if len(ropes) == 1:
return 0

min_cost = math.inf

for i in range(len(ropes)):
for j in range(i+1, len(ropes)):
merged = ropes[i] + ropes[j]
new_ropes = [ropes[k] for k in range(len(ropes)) if k != i and k != j]
new_ropes.append(merged)

          cost = merged + bruteForceMinCost(new_ropes)
          min_cost = min(min_cost, cost)

return min_cost

2. Heaps

def minCost(ropes):
heapq.heapify(ropes)
total = 0
while len(ropes) > 1:
first = heapq.heappop(ropes)
second = heapq.heappop(ropes)
cost = first + second
total += cost
heapq.heappush(ropes, cost)
return total
