ToDoodle

1. The request
Make a simple To-Do List that helps organize responsibilities and operations of day-to-day life for the average homeowner in America. Include options to personalize the system based on your demographic such as race, gender, financial situation, family size, etc.,

2. Questions to ask
What information should each task contain? 
A task name, a priority level, and whether it is completed.
How many priority levels should there be? 
Three: 1 for high, 2 for medium, and 3 for low.
Should completed tasks appear on the list? 
No.
In what order should the tasks appear? 
Highest priority first.
Should tasks with the same priority stay in their original order? 
Yes.
Should the program display how many tasks are left? 
Yes.
3. Inputs
An array of objects containing the following information for each task:
name — The name of the task (text).
priority — The importance of the task (number).
completed — Whether the task is finished (true or false).
4. Steps
Use a function to filter out completed tasks.
Sort the remaining tasks from highest to lowest priority.
Use a loop to display each unfinished task, followed by the total number of tasks remaining.
5. Outputs
A list of unfinished tasks organized by priority, followed by the total number of tasks I still need to complete.
6. Test Cases

Household Chores Schedule/Reminders

Dishes
Dusting
Laundry
Vacuum Floors
Clean Bathrooms
Wash Windows/Mirrors
Deep House Cleaning Schedule

Pay Bills

 Ability for any user to link any existing account and pay through a secure, built-in portal.
 Ability to track spending over time through manually logging or linking bank or financial     accounts.
 Ability to track your existing credit score utilizing by linking any user account or directing the user to all three major credit monitoring and reporting sites.
 Ability to apply for loans through sponsored members for promotions.

Health Tasks

Scheduled Office Visits Calendar and Reminders.
Self-Improvement Tasks and Suggestions.
Mental Health Mindfulness and Activities Education, Scheduling and Reminders.
Sleep Sounds Library. (Free and Paid Premium Tiers)

Social Media section of site with forums, profiles, etc.

Drawing/Art section - Relaxing art (Coloring or Free-Hand) with custom playlist uploaded from the users library or favorite streaming service.

Home Renovation Tasks

List, Schedule and Notifications of Typical Quarterly/Annual Homeowner Maintenance Tasks
Local contractors can advertise for repairs beyond the average homeowner.
 If they are selected, they must complete the job within a certain timeframe and pay a customer   finder’s fee to the app owner.
Links to the best rated YouTube videos/content to fit each scenario.
Step-by-step illustrated instructions and tool-list for each job/item.

Grocery Shopping
 Including a custom, color-coded list feature
 Built-In database with anything you can find at a typical grocery store.
 Maps feature showing all the nearest grocery stores to your location.
  User location is either gained by manually entering it themselves, agreeing to tracking cookies including location, or accepted to be tracked while utilizing the app during accepting the initial Terms of Service.

Built-in system for reminders/notifications of all types including any standard uses/functions.

Ability for any user to connect to various devices through an app.
  Either through an existing app store or they can scan a QR code that takes them to a website to download it directly
 This will allow the user to sync reminders/notifications, set custom schedules and sounds for each event or reminder, or utilize any typical feature of a similar pre-existing system.

EX.

Personal To-Do List

Pay electric bill - Priority 1
Wash laundry - Priority 2
Take out trash - Priority 2
Organize closet - Priority 3

4 tasks remaining

~But way deeper and a lot more complex.~

~I want to design a lifestyle system where everything the average person need is at the press of a button or the click of a link.~



7. Pseudocode

CREATE a list of tasks

CREATE a function to find unfinished tasks
  FOR EACH task in the list
    IF the task is not completed
      keep the task
  RETURN the unfinished tasks

SORT the unfinished tasks by priority
  Lowest priority number first

PRINT "Personal To-Do List"

FOR EACH unfinished task
  PRINT the task name and priority

PRINT the total number of unfinished tasks
