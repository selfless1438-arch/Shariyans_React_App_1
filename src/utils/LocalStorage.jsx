const employee = [
    {
        "id": 1,
        "name": "Jahandad Khan",
        "email": "employee1@example.com",
        "password": "123",
        "tasks": [
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Build Login Page",
                "taskDescription": "Create a responsive login page with email and password fields.",
                "taskDate": "2026-08-14",
                "category": "Development"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Fix Navbar Bug",
                "taskDescription": "Fix the navigation menu issue on mobile devices.",
                "taskDate": "2026-08-15",
                "category": "Bug Fixing"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Create Database",
                "taskDescription": "Create the required database tables for the employee system.",
                "taskDate": "2026-08-12",
                "category": "Database"
            },
            {
                "active": false,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Design Dashboard",
                "taskDescription": "Design a clean and responsive employee dashboard.",
                "taskDate": "2026-08-16",
                "category": "Design"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true,
                "taskTitle": "Deploy Website",
                "taskDescription": "Deploy the latest version of the website to the hosting server.",
                "taskDate": "2026-08-10",
                "category": "Deployment"
            }
        ]
    },
    {
        "id": 2,
        "name": "John Danial",
        "email": "employee2@example.com",
        "password": "123",
        "tasks": [
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Create Product Cards",
                "taskDescription": "Build reusable product cards using React components.",
                "taskDate": "2026-08-14",
                "category": "Development"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Update Product Images",
                "taskDescription": "Replace old product images with optimized images.",
                "taskDate": "2026-08-15",
                "category": "Content"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Setup GitHub Repository",
                "taskDescription": "Create the project repository and upload the initial code.",
                "taskDate": "2026-08-11",
                "category": "Development"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Add Search Feature",
                "taskDescription": "Add a search feature for filtering products.",
                "taskDate": "2026-08-17",
                "category": "Development"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true,
                "taskTitle": "Fix API Connection",
                "taskDescription": "Resolve the API connection issue in the product section.",
                "taskDate": "2026-08-09",
                "category": "Bug Fixing"
            }
        ]
    },
    {
        "id": 3,
        "name": "Maria Queen",
        "email": "employee3@example.com",
        "password": "123",
        "tasks": [
            {
                "active": false,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Create Contact Form",
                "taskDescription": "Develop a contact form with validation for all required fields.",
                "taskDate": "2026-08-14",
                "category": "Development"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Improve Website UI",
                "taskDescription": "Improve spacing, typography, buttons, and overall user interface.",
                "taskDate": "2026-08-16",
                "category": "Design"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Write Documentation",
                "taskDescription": "Document the main features and setup instructions.",
                "taskDate": "2026-08-12",
                "category": "Documentation"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Test Authentication",
                "taskDescription": "Test login, logout, and authentication functionality.",
                "taskDate": "2026-08-18",
                "category": "Testing"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true,
                "taskTitle": "Optimize Images",
                "taskDescription": "Reduce image sizes and improve website loading performance.",
                "taskDate": "2026-08-08",
                "category": "Performance"
            }
        ]
    },
    {
        "id": 4,
        "name": "Kim John",
        "email": "employee4@example.com",
        "password": "123",
        "tasks": [
            {
                "active": false,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Build Admin Panel",
                "taskDescription": "Create the basic layout and navigation for the admin panel.",
                "taskDate": "2026-08-14",
                "category": "Development"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Create User Table",
                "taskDescription": "Display employee information in a responsive data table.",
                "taskDate": "2026-08-15",
                "category": "Development"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Setup Project Structure",
                "taskDescription": "Organize the project into reusable components and folders.",
                "taskDate": "2026-08-10",
                "category": "Development"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Add Dashboard Charts",
                "taskDescription": "Add charts showing employee performance and task statistics.",
                "taskDate": "2026-08-19",
                "category": "Analytics"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true,
                "taskTitle": "Fix Responsive Layout",
                "taskDescription": "Fix layout problems appearing on tablet and mobile screens.",
                "taskDate": "2026-08-07",
                "category": "Bug Fixing"
            }
        ]
    },
    {
        "id": 5,
        "name": "Basit Ali",
        "email": "employee5@example.com",
        "password": "123",
        "tasks": [
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Develop API",
                "taskDescription": "Create API endpoints for employee and task management.",
                "taskDate": "2026-08-14",
                "category": "Backend"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Connect Database",
                "taskDescription": "Connect the application backend with the MySQL database.",
                "taskDate": "2026-08-15",
                "category": "Database"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Create Database Schema",
                "taskDescription": "Design and implement the database schema for the project.",
                "taskDate": "2026-08-11",
                "category": "Database"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Test API Endpoints",
                "taskDescription": "Test all API endpoints and verify their responses.",
                "taskDate": "2026-08-17",
                "category": "Testing"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true,
                "taskTitle": "Fix Server Error",
                "taskDescription": "Investigate and fix the server error occurring during API requests.",
                "taskDate": "2026-08-06",
                "category": "Bug Fixing"
            }
        ]
    }
];

const admin = [
    {
        "id": 1,
        "name": 'Danish Ameer',
        "email": "admin@example.com",
        "password": "123"
    }
];


export const setLocalStorage = () => {
    localStorage.setItem('employee', JSON.stringify(employee));
    localStorage.setItem('admin', JSON.stringify(admin));

}

export const getLocalStorage = () => {
    const employee = JSON.parse(localStorage.getItem('employee'));
    const admin = JSON.parse(localStorage.getItem('admin'));

    return { employee, admin };
}