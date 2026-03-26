1.INTRODUCTION

The Face Recognition Based Attendance Management System is an automated solution designed to modernize and simplify the traditional attendance marking process in educational institutions. Conventional attendance systems rely on manual roll calls or biometric devices, which are time-consuming, prone to human error, and vulnerable to proxy attendance. To overcome these limitations, this project integrates face recognition technology with an attendance management system to ensure accuracy, efficiency, and reliability.
The system captures real-time facial images of students using a camera and compares them with pre-trained facial data stored in the system. By using advanced image processing techniques and machine learning algorithms through OpenCV and the face_recognition library, the system accurately identifies students and marks their attendance automatically. This reduces manual intervention and eliminates fraudulent attendance practices.
The application provides separate login interfaces for teachers and students. Teachers can manage attendance records, initiate face recognition sessions, and generate attendance reports. Students can securely log in to view their attendance details, including total classes conducted, number of days present, and overall attendance percentage. All attendance data is stored in structured CSV files, ensuring organized record management and easy retrieval.
The system is developed using Python as the core programming language. Tkinter is used to design the graphical user interface, providing a user-friendly desktop application experience. The backend handles face recognition processing, data storage, attendance calculations, and report generation. The integration of these components creates a complete and functional attendance automation system.

1.1	EXISTING SYSTEM

In most educational institutions, attendance is recorded using traditional manual methods such as roll calls, paper registers, or signature sheets. In some cases, biometric systems like fingerprint scanners are used. However, these methods have several limitations and challenges.
The manual attendance system consumes valuable class time, especially in large classrooms. Teachers must call out each student’s name and mark their presence individually, which reduces effective teaching time. Additionally, manual records are prone to human errors such as incorrect marking, misplacement of records, or calculation mistakes while preparing attendance reports.
Biometric systems, although more advanced than manual methods, still require physical contact and dedicated hardware devices. These systems can experience issues such as device malfunction, fingerprint recognition failure, or hygiene concerns due to shared contact surfaces. Moreover, both manual and biometric systems are vulnerable to proxy attendance, where one student marks attendance on behalf of another.
The existing systems also lack real-time monitoring and automated reporting features. Generating attendance summaries, calculating percentages, and preparing reports require additional manual effort. Maintaining long-term attendance records in physical registers can be difficult and may lead to data loss or damage.
Due to these limitations, there is a need for a more efficient, secure, and automated attendance management solution, which can be achieved through face recognition technology.




1.2 NEED AND SCOPE OF COMPUTER SYSTEM

In educational institutions, attendance plays a vital role in monitoring student performance and discipline. Traditional attendance systems such as manual roll calls and paper registers consume valuable classroom time and are prone to human errors. There is also a high possibility of proxy attendance, where one student marks attendance for another. Managing and calculating attendance records manually can be time-consuming and inefficient.
With the advancement of technology, there is a need for a secure, automated, and accurate system that reduces manual effort and improves reliability. A Face Recognition Based Attendance Management System fulfills this need by automatically identifying students and marking attendance using facial recognition technology. It ensures transparency, reduces administrative workload, and saves time for both teachers and students.
The scope of this system includes automating the attendance process using face recognition technology within educational institutions such as schools and colleges. The system allows teachers to manage student records, conduct attendance sessions, and generate attendance reports. Students can log in to view their attendance details and percentage.
The system can be implemented in classrooms equipped with a camera and a computer. It supports secure data storage, report generation, and attendance tracking for multiple subjects. In the future, the system can be expanded by integrating a database (MySQL/SQLite), developing a web or mobile application, and adding cloud-based storage for large-scale deployment.


                   2. PROPOSED SYSTEM

The proposed system is a Face Recognition Based Attendance Management System designed  to automate and simplify  the attendance process in educational institutions. The system uses facial recognition technology to identify students and  mark their attendance automatically through a camera. This eliminates the need for manual roll calls and reduces the chances of proxy attendance.
In the proposed system, student facial data is captured and stored during the registration phase. During attendance sessions, the system captures real-time images through a camera and compares them with the stored dataset using image processing and machine learning algorithms. Once a match is found, the student’s attendance is recorded automatically with date and time.
The system provides separate login modules for teachers and students. Teachers can add or manage student details, initiate attendance sessions, and generate attendance reports. Students can log in to view their attendance records and percentage. All attendance data is stored in structured CSV files for organized management and easy retrieval.
The proposed system improves accuracy, reduces manual effort, saves time, and ensures secure and transparent attendance management. It provides a contactless, efficient, and modern solution suitable for today’s digital learning environment.





2.1	OBJECTIVES -

•  To develop an automated attendance system using face recognition technology.
•  To reduce manual effort and save classroom time during attendance marking.
•  To eliminate proxy attendance and improve attendance accuracy.
•  To provide a secure and reliable method for student identification.
•  To maintain digital attendance records for easy storage and retrieval.
•  To allow teachers to manage attendance and generate reports efficiently.
•  To enable students to view their attendance records and percentage.
•  To create a user-friendly graphical interface using Tkinter.
•  To ensure transparency and improve overall attendance management in educational institutions.





2.2 Requirement Gathering -

Requirement gathering is the process of identifying and analyzing the needs of users and the system before development. For the Face Recognition Based Attendance Management System, requirements were collected by understanding the problems in the existing manual attendance system and discussing the needs of teachers and students.
The primary requirement identified was the need for an automated attendance system that reduces manual effort and saves classroom time. Teachers require a system that can easily record attendance, generate reports, and maintain accurate records. Students require secure access to view their attendance details and percentage.
Another important requirement is the ability to recognize and identify students accurately using facial recognition technology. The system must capture images through a camera, compare them with stored data, and mark attendance automatically. It should also prevent duplicate or proxy attendance.
The system should have a user-friendly interface, separate login modules for teachers and students, and secure data storage. Additionally, the system must be able to store attendance records in a structured format and allow easy retrieval for report generation.
Based on these gathered requirements, the system was designed using Python, OpenCV, face_recognition library, and Tkinter to provide a complete and efficient attendance management solution.




2.3 Specific Requirements Specification(SRS) –

1. Introduction
1.1 Purpose
The purpose of this project is to develop a Face Recognition Based Attendance Management System that automates the attendance process using facial recognition technology. The system aims to reduce manual effort, prevent proxy attendance, and improve accuracy in attendance management.

1.2 Scope
The system captures student images using a camera, recognizes faces using image processing techniques, and records attendance automatically. Teachers can manage student data and generate reports, while students can view their attendance records and percentage. The system is developed as a desktop application using Python.
________________________________________
2. Overall Description
2.1 Product Perspective
The system is a standalone desktop application developed using Python and Tkinter for the graphical user interface. It uses OpenCV and the face_recognition library for face detection and recognition. Attendance data is stored in CSV files.



2.2 Product Functions
The system performs the following functions:
•	Student registration with facial data capture
•	Face recognition for attendance marking
•	Attendance storage and record management
•	Teacher login and attendance management
•	Student login and attendance viewing
•	Teacher login and attendance management
•	Student login and attendance viewing
•	Attendance report generation

2.3 User Classes
•	Teacher: Can manage student records, start attendance sessions, and generate reports.
•	Student: Can log in and view attendance records and percentage.
________________________________________
3. Functional Requirements
1.	The system shall allow teachers to register students with facial data.
2.	The system shall capture live video and detect faces using a camera.
3.	The system shall compare captured faces with stored facial data.
4.	The system shall automatically mark attendance upon successful recognition.
5.	The system shall prevent duplicate attendance marking on the same day.
6.	The system shall store attendance records with date and subject details.

4. Non-Functional Requirements
1.	The system should provide accurate face recognition results.
2.	The system should be user-friendly and easy to operate.
3.	The system should respond quickly during face detection.
4.	The system should securely store attendance records.
5.	The system should be reliable and operate without frequent crashes.
5. Hardware Requirements
•	Computer/Laptop
•	Webcam
•	Minimum 4GB RAM
•	Processor: Intel i3 or higher
________________________________________
6. Software Requirements
•	Operating System: Windows
•	Programming Language: Python
•	Libraries: OpenCV, face_recognition, Tkinter
•	Data Storage: CSV files
________________________________________
If you want, I can now provide:
•	System Architecture
•	Feasibility Study
•	Test Cases
•	Project Timeline
•	Full final year project report format (complete document) 📘






 


3. SYSTEM ANALYSIS



3.1	System Diagrams :

1. Data Flow Diagram (DFD) :
  

 

2.Entity Relationship Diagram (ERD) :

 

3.UML :

a. Use Case Diagram :













     Teacher                                                                                         Student








b. Class Diagram :


                                  
                                                     
                    1


                                                                                            1
Teacher
+ teacherID: int
+ username :S
+ password :String


+ Login
+ registerStudent()
+ startAttendance()
+ generateReport()
Student
+ name :String
+ enrollmentNo: int
+ FaceEncoding: array

+ markAttendance()
+ viewAttendance()


                                                                         
                                                              
 
                                                                                                                                                   1

Attendance Report
+ recordID: int
+ date: date
+ subject: String
+ status: String

+ saveToFile()

	                               1

                                0
	



                                 
 


	



 

4.SYSTEM DESIGEN










4.1 Database Design :-
Attendance tables :
Column Name	Data Type	Nullable	Default	Extra
Enrollment No	int	No	-	-
Name	varchar(25)	No	-	-
Date	int	No	-	-
Attendance	int	No	-	-

     Student Details tables
Column Name	Data Type	Nullable	Default	Extra
Enrollment No	int	No	-	-
Name	varchar(25)	No	-	-
     
Column Name	Data Type	Nullable	Default	Extra
Enrollment No	int	No	-	-
Name	varchar(25)	No	-	-
Date	int	No	-	-
   Daily Report tables

   

     Weekly Report tables
Column Name	Data Type	Nullable	Default	Extra
Enrollment No	int	No	-	-
Name	varchar(25)	No	-	-
Date	int	No	-	-
Present Days	int	No	-	-
Total Days	int	No	-	-
Attendance	Double	No	-	-
    
   Monthly Report tables
Column Name	Data Type	Nullable	Default	Extra
Enrollment No	int	No	-	-
Name	varchar(25)	No	-	-
Date	int	No	-	-
Present Days	int	No	-	-
Total Days	int	No	-	-
Attendance	Double	No	-	-



    Monthly Report tables
Column Name	Data Type	Nullable	Default	Extra
TeacherID	int	No	-	-
Name	varchar(25)	No	-	-
Password	int	No	-	-






     
    







 











INPUT DESIGN











4.2 Main Form :
 





1) Teacher Login form:
 


2) Teacher Signup form:
 

 3) Main Page After Login:
 
      
     4) Register new student form:






         

       5) Take Attendance form

        6) View Attendance Page:









	
      


         7) Student Login Form:









    8) Student attendance report:
        






4.3 OUTPUT DESIGN






1) Techers Login :
        a) Successful Login:
     








 
      b) Unsuccessful Login:
       



2) Student Login :
        a) Successful Login:
       

   









b) Unsuccessful Login:
 

5. IMPLEMENTATION
5.1	System Requirements-

Hardware :
•	Hard disk	:	Minimum 500 GB storage
•	RAM	:	4.00 GB
•	Processor	:	Intel(R) Core(TM) i5-1035G1
•	System type	:	64 bit
•	Web camera              :           Required for capturing facial             
	images

Software :
•	Operating System	:	Windows 10
•	Front End	:	Tkinter
•	Back End	:	Python(included Liabreries)
•	Report Writer	:	Excel Sheets(CSV files)








5.2	User Guidelines-

When you run the application, first the login window opens on which there are two options –1) forgot password & Login . By clicking on ‘Forgot Password’ admin can retrieve the password by answering  security  question.  After  successful  login  ,  ‘Dashboard’ window opens.
   5.3 Installation Process-
	Python(version 3.8 or above)
	Required librabries( Tkilnter, opencv-python, face_recognition, numpy).













6. OUTPUT REPORTS

     Teacher_Details Reports :
Teacher ID	Name	Password
101	sakshi misal	@nck
102	aishwarya jagdale	@nck
103	manali kate	@nck
104	geetanjali patil	@nck
105	sayali mhasvekar	@nck


          






             Student_Details Reports :
Enrollment No	Name
71	love
34	parth
22	kartik
220	Jagruti
120	akib
           











      Attendance Reports :
Enrollment	Name	Date	Attendance %
34	parth	1	100.00%
71	love	0	100.00%
22	kartik	1	100.00%
220	Jagruti	0	100.00%
120	akib	1	100.00%

    Daily Attendance Reports :
Enrollment No	Name	Date
34	parth	1
71	love	0
22	kartik	1
220	Jagruti	0
120	akib	1



            



	







     Weekly_Attendance Reports :
Enrollment No	Name	Date	Present Days	Total Days	Attendance (%)
34	parth	1	1	1	100.00%
71	love	0	0	1	00.00%
22	kartik	1	1	1	100.00%
220	Jagruti	0	0	1	00.00%
120	akib	1	1	1	100.00%

     Weekly_Attendance Reports :
Enrollment No	Name	Date	Present Days	Total Days	Attendance (%)
34	parth	1	1	1	100.00%
71	love	0	0	1	00.00%
22	kartik	1	1	1	100.00%
220	Jagruti	0	0	1	00.00%
120	akib	1	1	1	100.00%






7. Conclusion & Suggestions

7.1	Conclusion :

      The Face Recognition Based Attendance Management System successfully automates the traditional attendance process using facial recognition technology. The system reduces manual effort, saves classroom time, and minimizes the chances of proxy attendance. By integrating Python, OpenCV, and a Tkinter-based graphical interface, the project provides an efficient and user-friendly solution for attendance management.The system ensures accurate identification of students and maintains digital attendance records for easy storage and retrieval. Overall, the project demonstrates how modern technology can improve transparency, reliability, and efficiency in educational institutions.

      7.2  Suggestion :
•  The system can be upgraded by integrating a proper database like MySQL or           SQLite instead of CSV files.
•  A web-based or mobile application version can be developed for remote access.
•  Cloud storage can be implemented for secure and large-scale data management.
•  Additional security features such as password encryption can be added.
•  The system can be enhanced with AI-based improvements for better face recognition accuracy.



