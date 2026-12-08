# Experiment 8: CRUD Operations Using MongoDB and MongoDB SHELL

## Aim
To perform CRUD operations (Create, Read, Update, and Delete) on the `students` collection of the `studentDB` database using MongoDB Shell (`mongosh`).

## Software Used
- MongoDB Atlas
- MongoDB Shell (`mongosh`)

## Database Details
- Database Name: `studentDB`
- Collection Name: `students`

## Step 1: Connect to Database

Select the database:

```javascript
use studentDB
```

Display the available collections:

```javascript
show collections
```

Verify the student records:

```javascript
db.students.find().pretty()
```

Five existing student records were verified successfully.

**Screenshot:**

![Five Student Records](Screenshots/01-five-students.png)

## Step 2: READ Operation – Find Students Older Than 20

**Command:**

```javascript
db.students.find({ age: { $gt: 20 } }).pretty()
```

**Explanation:**
- `find()` retrieves documents matching a condition.
- `$gt` means greater than.
- The query finds students whose age is greater than 20.

**Result:**

Three matching students were found:
- Riya – 21
- Sneha – 22
- Dev – 23

**Screenshot:**

![Find Students](Screenshots/02-find.png)

## Step 3: UPDATE Operation – Update Student Age

We updated Anuj's age from 18 to 19 using the `$set` operator.

**Command:**

```javascript
db.students.updateOne(
  { name: "Anuj" },
  { $set: { age: 19 } }
)
```

**Verification Command:**

```javascript
db.students.find({ name: "Anuj" }).pretty()
```

**Explanation:**
- `updateOne()` updates one matching document.
- The filter identifies the student named Anuj.
- `$set` updates the specified field.
- Anuj's age was successfully changed to 19.

**Screenshot:**

![Update Student](Screenshots/05-update.png)

## Step 4: DELETE Operation – Delete a Student

We deleted the student named Riya from the collection.

**Command:**

```javascript
db.students.deleteOne({ name: "Riya" })
```

**Verification Command:**

```javascript
db.students.find().pretty()
```

**Explanation:**
- `deleteOne()` deletes one matching document.
- The filter identifies the student named Riya.
- The deletion was successful.

**Result:**

Four student records remained after deletion:
- Aarav
- Sneha
- Dev
- Anuj

**Screenshot:**

![Delete Student](Screenshots/06-delete.png)

## Result

Successfully performed and verified the CRUD-related operations on the MongoDB `studentDB.students` collection using MongoDB Shell.

The operations included verifying the existing student records, retrieving students older than 20, updating a student's age using `$set`, and deleting a student using `deleteOne()`.