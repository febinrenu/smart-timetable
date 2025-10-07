class SmartTimetableApp {
    constructor() {
        this.currentUser = null;
        this.currentRole = null;
        this.currentView = null;
        this.charts = {};
        
        // Application Data
        this.data = {
            users: [
                {id: "admin1", name: "Dr. Sarah Wilson", role: "admin", email: "admin@university.edu", department: "Computer Science", avatar: "👩‍💼"},
                {id: "faculty1", name: "Prof. John Smith", role: "faculty", email: "jsmith@university.edu", department: "Mathematics", avatar: "👨‍🏫"},
                {id: "faculty2", name: "Dr. Emily Brown", role: "faculty", email: "ebrown@university.edu", department: "Computer Science", avatar: "👩‍🔬"},
                {id: "faculty3", name: "Prof. Michael Davis", role: "faculty", email: "mdavis@university.edu", department: "Physics", avatar: "🧑‍🔬"},
                {id: "student1", name: "Alice Johnson", role: "student", email: "alice.j@student.edu", year: "3", program: "Computer Science", avatar: "👩‍🎓"},
                {id: "student2", name: "Bob Miller", role: "student", email: "bob.m@student.edu", year: "2", program: "Mathematics", avatar: "👨‍🎓"}
            ],
            courses: [
                {id: "CS101", name: "Introduction to Programming", credits: 3, department: "Computer Science", instructor: "faculty2", capacity: 50, duration: 90, frequency: "3x/week", color: "#2196f3"},
                {id: "MATH201", name: "Calculus II", credits: 4, department: "Mathematics", instructor: "faculty1", capacity: 40, duration: 60, frequency: "4x/week", color: "#00c853"},
                {id: "PHY301", name: "Quantum Physics", credits: 3, department: "Physics", instructor: "faculty3", capacity: 30, duration: 75, frequency: "3x/week", color: "#ff6d00"},
                {id: "CS202", name: "Data Structures", credits: 3, department: "Computer Science", instructor: "faculty2", capacity: 45, duration: 90, frequency: "2x/week", color: "#9c27b0"},
                {id: "MATH301", name: "Linear Algebra", credits: 3, department: "Mathematics", instructor: "faculty1", capacity: 35, duration: 60, frequency: "3x/week", color: "#00bcd4"}
            ],
            rooms: [
                {id: "R101", name: "Lecture Hall A", capacity: 80, type: "lecture", equipment: ["projector", "audio_system", "whiteboard"], building: "Main Building", floor: 1},
                {id: "R102", name: "Computer Lab 1", capacity: 30, type: "lab", equipment: ["computers", "projector", "air_conditioning"], building: "Tech Building", floor: 2},
                {id: "R103", name: "Seminar Room B", capacity: 25, type: "seminar", equipment: ["projector", "whiteboard"], building: "Main Building", floor: 3},
                {id: "R104", name: "Physics Lab", capacity: 20, type: "lab", equipment: ["lab_benches", "specialized_equipment"], building: "Science Building", floor: 1},
                {id: "R105", name: "Mathematics Room", capacity: 40, type: "lecture", equipment: ["whiteboard", "projector"], building: "Main Building", floor: 2}
            ],
            timetable: [
                {id: "T1", courseId: "CS101", roomId: "R102", day: "Monday", startTime: "09:00", endTime: "10:30", instructorId: "faculty2", students: ["student1"], week: 1},
                {id: "T2", courseId: "MATH201", roomId: "R105", day: "Monday", startTime: "11:00", endTime: "12:00", instructorId: "faculty1", students: ["student1", "student2"], week: 1},
                {id: "T3", courseId: "PHY301", roomId: "R104", day: "Tuesday", startTime: "14:00", endTime: "15:15", instructorId: "faculty3", students: ["student1"], week: 1},
                {id: "T4", courseId: "CS202", roomId: "R102", day: "Wednesday", startTime: "09:00", endTime: "10:30", instructorId: "faculty2", students: ["student1"], week: 1},
                {id: "T5", courseId: "MATH301", roomId: "R105", day: "Thursday", startTime: "11:00", endTime: "12:00", instructorId: "faculty1", students: ["student2"], week: 1},
                {id: "T6", courseId: "CS101", roomId: "R102", day: "Wednesday", startTime: "14:00", endTime: "15:30", instructorId: "faculty2", students: ["student1"], week: 1},
                {id: "T7", courseId: "MATH201", roomId: "R105", day: "Friday", startTime: "09:00", endTime: "10:00", instructorId: "faculty1", students: ["student1", "student2"], week: 1}
            ],
            swapRequests: [
                {id: "SR1", requesterId: "student1", originalSlot: "T1", requestedSlot: "T4", status: "pending", reason: "Time conflict with part-time job", timestamp: "2025-10-06T08:00:00Z"},
                {id: "SR2", requesterId: "student2", originalSlot: "T5", requestedSlot: "T2", status: "approved", reason: "Medical appointment", timestamp: "2025-10-05T14:30:00Z"}
            ],
            analytics: {
                roomUtilization: [
                    {room: "R101", utilization: 75, hours: 30},
                    {room: "R102", utilization: 85, hours: 34},
                    {room: "R103", utilization: 60, hours: 24},
                    {room: "R104", utilization: 70, hours: 28},
                    {room: "R105", utilization: 80, hours: 32}
                ],
                facultyLoad: [
                    {faculty: "Prof. John Smith", hours: 18, courses: 3},
                    {faculty: "Dr. Emily Brown", hours: 16, courses: 2},
                    {faculty: "Prof. Michael Davis", hours: 12, courses: 2}
                ]
            }
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupThemeToggle();
        this.showLoginScreen();
    }

    setupEventListeners() {
        // Role selection
        document.querySelectorAll('.role-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const role = e.currentTarget.dataset.role;
                this.login(role);
            });
        });

        // Logout functionality
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }

        // Navigation
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('nav-item') || e.target.closest('.nav-item')) {
                const navItem = e.target.classList.contains('nav-item') ? e.target : e.target.closest('.nav-item');
                const view = navItem.dataset.view;
                if (view) {
                    this.navigateToView(view);
                }
            }
        });

        // Tab switching
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('tab-btn')) {
                this.switchTab(e.target.dataset.tab);
            }
        });

        // Modal handling
        this.setupModalHandlers();

        // Calendar controls
        this.setupCalendarControls();

        // Admin handlers
        this.setupAdminHandlers();
    }

    showLoginScreen() {
        document.getElementById('loginScreen').classList.remove('hidden');
        document.getElementById('mainApp').classList.add('hidden');
    }

    login(role) {
        const user = this.data.users.find(u => u.role === role);
        if (user) {
            this.currentUser = user;
            this.currentRole = role;
            
            // Update UI
            document.getElementById('userName').textContent = user.name;
            document.getElementById('userAvatar').textContent = user.avatar;
            document.getElementById('userRole').textContent = role.charAt(0).toUpperCase() + role.slice(1);
            
            // Transition to main app
            document.getElementById('loginScreen').classList.add('hidden');
            document.getElementById('mainApp').classList.remove('hidden');
            
            this.setupRoleInterface(role);
        }
    }

    logout() {
        this.currentUser = null;
        this.currentRole = null;
        this.currentView = null;
        
        // Clear all charts
        this.clearCharts();
        
        // Hide modal if open
        const modal = document.getElementById('swapModal');
        if (modal) {
            modal.classList.add('hidden');
        }
        
        // Return to login screen
        document.getElementById('mainApp').classList.add('hidden');
        document.getElementById('loginScreen').classList.remove('hidden');
    }

    setupRoleInterface(role) {
        // Hide all navigation sections
        document.querySelectorAll('.nav-section').forEach(nav => nav.classList.add('hidden'));
        
        // Show appropriate navigation
        const navElement = document.getElementById(`${role}Nav`);
        if (navElement) {
            navElement.classList.remove('hidden');
        }
        
        // Navigate to default dashboard
        const defaultView = `${role}-dashboard`;
        this.navigateToView(defaultView);
    }

    navigateToView(viewId) {
        // Hide all views
        document.querySelectorAll('.view').forEach(view => view.classList.add('hidden'));
        
        // Show selected view
        const targetView = document.getElementById(viewId);
        if (targetView) {
            targetView.classList.remove('hidden');
            this.currentView = viewId;
            
            // Update navigation active state
            document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
            const navItem = document.querySelector(`[data-view="${viewId}"]`);
            if (navItem) {
                navItem.classList.add('active');
            }
            
            // Load view-specific content
            this.loadViewContent(viewId);
        }
    }

    loadViewContent(viewId) {
        switch(viewId) {
            case 'student-dashboard':
                this.loadStudentDashboard();
                break;
            case 'student-calendar':
                this.loadStudentCalendar();
                break;
            case 'student-courses':
                this.loadStudentCourses();
                break;
            case 'student-swaps':
                this.loadStudentSwaps();
                break;
            case 'faculty-dashboard':
                this.loadFacultyDashboard();
                break;
            case 'faculty-schedule':
                this.loadFacultySchedule();
                break;
            case 'faculty-availability':
                this.loadFacultyAvailability();
                break;
            case 'faculty-requests':
                this.loadFacultyRequests();
                break;
            case 'faculty-analytics':
                this.loadFacultyAnalytics();
                break;
            case 'admin-overview':
                this.loadAdminOverview();
                break;
            case 'admin-data':
                this.loadAdminData();
                break;
            case 'admin-optimizer':
                this.loadAdminOptimizer();
                break;
            case 'admin-constraints':
                this.loadAdminConstraints();
                break;
            case 'admin-analytics':
                this.loadAdminAnalytics();
                break;
        }
    }

    // Student Dashboard
    loadStudentDashboard() {
        this.loadTodayClasses();
        this.createStudentWeekChart();
        this.loadUpcomingEvents();
        this.loadNotifications();
    }

    loadTodayClasses() {
        const container = document.getElementById('todayClasses');
        if (!container) return;
        
        const studentTimetable = this.data.timetable.filter(t => 
            t.students.includes(this.currentUser.id) && t.day === 'Monday'
        );

        if (studentTimetable.length === 0) {
            container.innerHTML = '<div style="text-align: center; color: #6c757d; padding: 2rem;">No classes today</div>';
            return;
        }

        container.innerHTML = studentTimetable.map(t => {
            const course = this.data.courses.find(c => c.id === t.courseId);
            const room = this.data.rooms.find(r => r.id === t.roomId);
            
            return `
                <div class="class-item">
                    <div class="class-time">${t.startTime} - ${t.endTime}</div>
                    <div class="class-name">${course.name}</div>
                    <div class="class-room">${room.name}</div>
                </div>
            `;
        }).join('');
    }

    createStudentWeekChart() {
        const ctx = document.getElementById('studentWeekChart');
        if (!ctx) return;

        if (this.charts.studentWeek) {
            this.charts.studentWeek.destroy();
        }

        this.charts.studentWeek = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Classes', 'Study Time', 'Free Time'],
                datasets: [{
                    data: [12, 20, 28],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }

    loadUpcomingEvents() {
        const container = document.getElementById('upcomingEvents');
        if (container) {
            container.innerHTML = `
                <div class="event-item">
                    <div class="event-title">Assignment Due: Data Structures</div>
                    <div class="event-time">Tomorrow, 11:59 PM</div>
                </div>
                <div class="event-item">
                    <div class="event-title">Midterm Exam: Calculus II</div>
                    <div class="event-time">Friday, 2:00 PM</div>
                </div>
            `;
        }
    }

    loadNotifications() {
        const container = document.getElementById('notifications');
        if (container) {
            container.innerHTML = `
                <div class="notification-item success">
                    <div class="notification-text">Schedule updated successfully</div>
                    <div class="notification-time">2 hours ago</div>
                </div>
                <div class="notification-item info">
                    <div class="notification-text">New timetable published</div>
                    <div class="notification-time">1 day ago</div>
                </div>
            `;
        }
    }

    // Student Calendar
    loadStudentCalendar() {
        this.createWeeklyCalendar('weeklyCalendar', 'student');
    }

    createWeeklyCalendar(containerId, userType) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const days = ['Time', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const timeSlots = [
            '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
        ];

        let html = '';
        
        // Create header
        days.forEach(day => {
            html += `<div style="background: linear-gradient(135deg, #1a237e 0%, #2196f3 100%); color: white; padding: 1rem; text-align: center; font-weight: 600; border: 1px solid #e9ecef;">${day}</div>`;
        });

        // Create time slots and cells
        timeSlots.forEach(time => {
            html += `<div style="background: #f8f9fa; padding: 0.75rem; text-align: center; font-weight: 500; color: #6c757d; border: 1px solid #e9ecef;">${time}</div>`;
            
            for (let i = 1; i < 8; i++) {
                const dayName = days[i];
                const events = this.getEventsForTimeSlot(time, dayName, userType);
                html += `
                    <div style="min-height: 60px; padding: 0.5rem; border: 1px solid #e9ecef; background: white; position: relative;" data-time="${time}" data-day="${dayName}">
                        ${events.map(event => `
                            <div style="background: ${event.color || '#1FB8CD'}; color: white; padding: 0.25rem 0.5rem; margin: 0.125rem 0; border-radius: 6px; font-size: 0.75rem; cursor: pointer;">
                                <div style="font-weight: 600;">${event.title}</div>
                                <div style="opacity: 0.8;">${event.room}</div>
                            </div>
                        `).join('')}
                    </div>
                `;
            }
        });

        container.innerHTML = html;
    }

    getEventsForTimeSlot(time, day, userType) {
        const events = [];
        let filteredTimetable = [];
        
        if (userType === 'student') {
            filteredTimetable = this.data.timetable.filter(t => 
                t.students.includes(this.currentUser.id)
            );
        } else if (userType === 'faculty') {
            filteredTimetable = this.data.timetable.filter(t => 
                t.instructorId === this.currentUser.id
            );
        } else {
            filteredTimetable = this.data.timetable;
        }
        
        filteredTimetable.forEach(t => {
            const course = this.data.courses.find(c => c.id === t.courseId);
            const room = this.data.rooms.find(r => r.id === t.roomId);
            
            if (t.day === day && t.startTime === time) {
                events.push({
                    id: t.id,
                    title: course.name,
                    room: room.name,
                    color: course.color,
                    time: `${t.startTime} - ${t.endTime}`
                });
            }
        });
        
        return events;
    }

    // Student Courses
    loadStudentCourses() {
        const container = document.getElementById('coursesGrid');
        if (!container) return;
        
        const studentCourses = this.data.timetable
            .filter(t => t.students.includes(this.currentUser.id))
            .map(t => this.data.courses.find(c => c.id === t.courseId))
            .filter((course, index, self) => self.findIndex(c => c.id === course.id) === index);

        container.innerHTML = studentCourses.map(course => {
            const instructor = this.data.users.find(u => u.id === course.instructor);
            return `
                <div style="background: white; border-radius: 16px; padding: 2rem; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); border: 1px solid #e9ecef; transition: all 0.3s ease;">
                    <div style="background: ${course.color}; color: white; padding: 1rem; border-radius: 12px; margin-bottom: 1.5rem;">
                        <div style="font-weight: 700; font-size: 1.25rem;">${course.id}</div>
                        <div style="opacity: 0.9;">${course.name}</div>
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
                        <div>
                            <div style="font-size: 0.75rem; color: #6c757d; text-transform: uppercase; margin-bottom: 0.25rem;">Instructor</div>
                            <div style="font-weight: 500;">${instructor.name}</div>
                        </div>
                        <div>
                            <div style="font-size: 0.75rem; color: #6c757d; text-transform: uppercase; margin-bottom: 0.25rem;">Credits</div>
                            <div style="font-weight: 500;">${course.credits}</div>
                        </div>
                        <div>
                            <div style="font-size: 0.75rem; color: #6c757d; text-transform: uppercase; margin-bottom: 0.25rem;">Frequency</div>
                            <div style="font-weight: 500;">${course.frequency}</div>
                        </div>
                    </div>
                    <button class="secondary-btn" style="width: 100%;">View Details</button>
                </div>
            `;
        }).join('');
    }

    // Student Swaps
    loadStudentSwaps() {
        const container = document.getElementById('swapRequestsList');
        if (!container) return;
        
        const userRequests = this.data.swapRequests.filter(r => 
            r.requesterId === this.currentUser.id
        );

        if (userRequests.length === 0) {
            container.innerHTML = '<div style="text-align: center; color: #6c757d; padding: 3rem;">No swap requests yet. Click "New Request" to create one.</div>';
            return;
        }

        container.innerHTML = userRequests.map(request => {
            const originalTimetable = this.data.timetable.find(t => t.id === request.originalSlot);
            const requestedTimetable = this.data.timetable.find(t => t.id === request.requestedSlot);
            const statusColor = request.status === 'pending' ? '#ff6d00' : request.status === 'approved' ? '#00c853' : '#f44336';
            
            return `
                <div style="background: white; border-radius: 16px; padding: 2rem; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); border: 1px solid #e9ecef; margin-bottom: 1rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <h3 style="color: #343a40; margin: 0;">Time Swap Request</h3>
                        <div style="background: ${statusColor}; color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;">
                            ${request.status}
                        </div>
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <p style="margin-bottom: 0.5rem;"><strong>Reason:</strong> ${request.reason}</p>
                        <p style="margin-bottom: 0.5rem;"><strong>Original:</strong> ${originalTimetable ? `${originalTimetable.day} ${originalTimetable.startTime} - ${originalTimetable.endTime}` : 'Unknown'}</p>
                        <p style="margin-bottom: 0.5rem;"><strong>Requested:</strong> ${requestedTimetable ? `${requestedTimetable.day} ${requestedTimetable.startTime} - ${requestedTimetable.endTime}` : 'Unknown'}</p>
                    </div>
                    ${request.status === 'pending' ? `
                        <button class="outline-btn small" onclick="app.cancelSwapRequest('${request.id}')">Cancel Request</button>
                    ` : ''}
                </div>
            `;
        }).join('');
    }

    // Faculty Dashboard
    loadFacultyDashboard() {
        this.loadFacultyTodayClasses();
        this.loadFacultyRooms();
        this.loadPendingRequests();
    }

    loadFacultyTodayClasses() {
        const container = document.getElementById('facultyTodayClasses');
        if (!container) return;
        
        const todayClasses = this.data.timetable.filter(t => 
            t.instructorId === this.currentUser.id && t.day === 'Monday'
        );

        if (todayClasses.length === 0) {
            container.innerHTML = '<div style="text-align: center; color: #6c757d; padding: 2rem;">No classes today</div>';
            return;
        }

        container.innerHTML = todayClasses.map(t => {
            const course = this.data.courses.find(c => c.id === t.courseId);
            const room = this.data.rooms.find(r => r.id === t.roomId);
            
            return `
                <div class="class-item">
                    <div class="class-time">${t.startTime} - ${t.endTime}</div>
                    <div class="class-name">${course.name}</div>
                    <div class="class-room">${room.name} • ${t.students.length} students</div>
                </div>
            `;
        }).join('');
    }

    loadFacultyRooms() {
        const container = document.getElementById('facultyRooms');
        if (!container) return;
        
        const facultyRooms = [...new Set(this.data.timetable
            .filter(t => t.instructorId === this.currentUser.id)
            .map(t => t.roomId)
        )].map(roomId => this.data.rooms.find(r => r.id === roomId));

        container.innerHTML = facultyRooms.map(room => `
            <div style="padding: 0.75rem 0; border-bottom: 1px solid #e9ecef;">
                <div style="font-weight: 500; color: #343a40;">${room.name}</div>
                <div style="color: #6c757d; font-size: 0.875rem;">${room.building} • Capacity: ${room.capacity}</div>
            </div>
        `).join('');
    }

    loadPendingRequests() {
        const container = document.getElementById('pendingRequests');
        if (container) {
            container.innerHTML = `
                <div style="padding: 1rem 0; border-bottom: 1px solid #e9ecef;">
                    <div style="font-weight: 500; margin-bottom: 0.5rem;">Substitute Request</div>
                    <div style="color: #6c757d; font-size: 0.875rem; margin-bottom: 1rem;">CS101 - Monday 9:00 AM</div>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="outline-btn small">Decline</button>
                        <button class="primary-btn" style="padding: 0.25rem 0.75rem; font-size: 0.875rem;">Accept</button>
                    </div>
                </div>
            `;
        }
    }

    // Faculty Schedule
    loadFacultySchedule() {
        this.createWeeklyCalendar('facultyCalendar', 'faculty');
    }

    // Faculty Availability
    loadFacultyAvailability() {
        this.createAvailabilityGrid();
    }

    createAvailabilityGrid() {
        const container = document.getElementById('availabilityGrid');
        if (!container) return;

        const days = ['Time', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
        const times = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

        let html = '';
        
        // Header
        days.forEach(day => {
            html += `<div style="background: #f8f9fa; padding: 1rem; text-align: center; font-weight: 600; border: 1px solid #e9ecef;">${day}</div>`;
        });

        // Time slots
        times.forEach(time => {
            html += `<div style="background: #f8f9fa; padding: 0.75rem; text-align: center; font-weight: 500; color: #6c757d; border: 1px solid #e9ecef;">${time}</div>`;
            
            for (let i = 1; i < 6; i++) {
                const dayName = days[i];
                html += `<div class="availability-cell" style="min-height: 50px; border: 1px solid #e9ecef; background: white; cursor: pointer; transition: background-color 0.2s;" data-time="${time}" data-day="${dayName}"></div>`;
            }
        });

        container.innerHTML = html;

        // Add click handlers for availability selection
        container.addEventListener('click', (e) => {
            if (e.target.classList.contains('availability-cell')) {
                if (e.target.style.backgroundColor === 'rgb(244, 67, 54)') {
                    e.target.style.backgroundColor = 'white';
                } else {
                    e.target.style.backgroundColor = '#f44336';
                }
            }
        });
    }

    // Faculty Requests
    loadFacultyRequests() {
        const container = document.getElementById('facultyRequestsList');
        if (container) {
            container.innerHTML = `
                <div style="background: white; border-radius: 16px; padding: 2rem; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); border: 1px solid #e9ecef;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <h3 style="margin: 0;">Student Swap Request</h3>
                        <div style="background: #ff6d00; color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.75rem; font-weight: 600;">PENDING</div>
                    </div>
                    <p style="color: #6c757d; margin-bottom: 1.5rem;">Alice Johnson wants to swap CS101 Monday 9:00 AM to Wednesday 9:00 AM due to work conflict.</p>
                    <div style="display: flex; gap: 1rem;">
                        <button class="outline-btn">Deny</button>
                        <button class="primary-btn">Approve</button>
                    </div>
                </div>
            `;
        }
    }

    // Faculty Analytics
    loadFacultyAnalytics() {
        this.createFacultyLoadChart();
    }

    createFacultyLoadChart() {
        const ctx = document.getElementById('facultyLoadChart');
        if (!ctx) return;

        if (this.charts.facultyLoad) {
            this.charts.facultyLoad.destroy();
        }

        this.charts.facultyLoad = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                datasets: [{
                    label: 'Teaching Hours',
                    data: [3, 2, 4, 2, 1],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Hours'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    // Admin Overview
    loadAdminOverview() {
        this.loadRecentActivity();
        this.createUtilizationChart();
    }

    loadRecentActivity() {
        const container = document.getElementById('recentActivity');
        if (container) {
            container.innerHTML = `
                <div style="padding: 0.75rem 0; border-bottom: 1px solid #e9ecef;">
                    <div style="font-weight: 500; margin-bottom: 0.25rem;">Optimization completed for Fall 2025</div>
                    <div style="color: #6c757d; font-size: 0.875rem;">2 hours ago</div>
                </div>
                <div style="padding: 0.75rem 0; border-bottom: 1px solid #e9ecef;">
                    <div style="font-weight: 500; margin-bottom: 0.25rem;">New faculty member added</div>
                    <div style="color: #6c757d; font-size: 0.875rem;">5 hours ago</div>
                </div>
                <div style="padding: 0.75rem 0;">
                    <div style="font-weight: 500; margin-bottom: 0.25rem;">Room R103 equipment updated</div>
                    <div style="color: #6c757d; font-size: 0.875rem;">1 day ago</div>
                </div>
            `;
        }
    }

    createUtilizationChart() {
        const ctx = document.getElementById('utilizationChart');
        if (!ctx) return;

        if (this.charts.utilization) {
            this.charts.utilization.destroy();
        }

        this.charts.utilization = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Used', 'Available'],
                datasets: [{
                    data: [75, 25],
                    backgroundColor: ['#1FB8CD', '#ECEBD5'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Admin Data Management
    loadAdminData() {
        // Load all tables
        this.loadCoursesTable();
        this.loadFacultyTable();
        this.loadRoomsTable();
        this.loadStudentsTable();
    }

    loadCoursesTable() {
        const container = document.getElementById('coursesTable');
        if (!container) return;
        
        container.innerHTML = `
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background: #f8f9fa;">
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Code</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Name</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Credits</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Instructor</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.data.courses.map(course => {
                        const instructor = this.data.users.find(u => u.id === course.instructor);
                        return `
                            <tr style="border-bottom: 1px solid #e9ecef;">
                                <td style="padding: 1rem; font-weight: 600;">${course.id}</td>
                                <td style="padding: 1rem;">${course.name}</td>
                                <td style="padding: 1rem;">${course.credits}</td>
                                <td style="padding: 1rem;">${instructor?.name || 'Unknown'}</td>
                                <td style="padding: 1rem;">
                                    <button class="secondary-btn" style="padding: 0.25rem 0.75rem; font-size: 0.875rem; margin-right: 0.5rem;">Edit</button>
                                    <button class="outline-btn small">Delete</button>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        `;
    }

    loadFacultyTable() {
        const container = document.getElementById('facultyTable');
        if (!container) return;
        
        const faculty = this.data.users.filter(u => u.role === 'faculty');
        container.innerHTML = `
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background: #f8f9fa;">
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Name</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Email</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Department</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Load</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${faculty.map(f => `
                        <tr style="border-bottom: 1px solid #e9ecef;">
                            <td style="padding: 1rem; font-weight: 500;">${f.name}</td>
                            <td style="padding: 1rem;">${f.email}</td>
                            <td style="padding: 1rem;">${f.department}</td>
                            <td style="padding: 1rem;">${this.getFacultyLoad(f.id)} hrs</td>
                            <td style="padding: 1rem;">
                                <button class="secondary-btn" style="padding: 0.25rem 0.75rem; font-size: 0.875rem; margin-right: 0.5rem;">Edit</button>
                                <button class="outline-btn small">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    loadRoomsTable() {
        const container = document.getElementById('roomsTable');
        if (!container) return;
        
        container.innerHTML = `
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background: #f8f9fa;">
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Name</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Type</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Capacity</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Building</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.data.rooms.map(room => `
                        <tr style="border-bottom: 1px solid #e9ecef;">
                            <td style="padding: 1rem; font-weight: 500;">${room.name}</td>
                            <td style="padding: 1rem;">${room.type}</td>
                            <td style="padding: 1rem;">${room.capacity}</td>
                            <td style="padding: 1rem;">${room.building}</td>
                            <td style="padding: 1rem;">
                                <button class="secondary-btn" style="padding: 0.25rem 0.75rem; font-size: 0.875rem; margin-right: 0.5rem;">Edit</button>
                                <button class="outline-btn small">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    loadStudentsTable() {
        const container = document.getElementById('studentsTable');
        if (!container) return;
        
        const students = this.data.users.filter(u => u.role === 'student');
        container.innerHTML = `
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background: #f8f9fa;">
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Name</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Email</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Program</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Year</th>
                        <th style="padding: 1rem; text-align: left; border-bottom: 1px solid #e9ecef;">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${students.map(s => `
                        <tr style="border-bottom: 1px solid #e9ecef;">
                            <td style="padding: 1rem; font-weight: 500;">${s.name}</td>
                            <td style="padding: 1rem;">${s.email}</td>
                            <td style="padding: 1rem;">${s.program || 'N/A'}</td>
                            <td style="padding: 1rem;">${s.year || 'N/A'}</td>
                            <td style="padding: 1rem;">
                                <button class="secondary-btn" style="padding: 0.25rem 0.75rem; font-size: 0.875rem; margin-right: 0.5rem;">Edit</button>
                                <button class="outline-btn small">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    // Admin Optimizer
    loadAdminOptimizer() {
        const container = document.getElementById('optimizerResults');
        if (container) {
            container.innerHTML = `
                <div style="display: grid; gap: 1.5rem;">
                    <div style="background: white; border-radius: 16px; padding: 2rem; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); border: 1px solid #e9ecef;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                            <h3 style="margin: 0;">Solution #1 (Recommended)</h3>
                            <div style="background: linear-gradient(135deg, #00c853 0%, #00bcd4 100%); color: white; padding: 0.5rem 1rem; border-radius: 12px; font-weight: 600;">Score: 95</div>
                        </div>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
                            <div style="text-align: center;">
                                <div style="font-size: 2rem; font-weight: 700; color: #00c853;">0</div>
                                <div style="color: #6c757d; font-size: 0.875rem;">Conflicts</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 2rem; font-weight: 700; color: #2196f3;">85%</div>
                                <div style="color: #6c757d; font-size: 0.875rem;">Room Utilization</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 2rem; font-weight: 700; color: #ff6d00;">2.3</div>
                                <div style="color: #6c757d; font-size: 0.875rem;">Avg Faculty Gaps</div>
                            </div>
                        </div>
                        <div style="display: flex; gap: 1rem;">
                            <button class="primary-btn">Apply Solution</button>
                            <button class="secondary-btn">Preview</button>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    // Admin Constraints
    loadAdminConstraints() {
        const container = document.getElementById('constraintsList');
        if (container) {
            const constraints = [
                { type: 'hard', title: 'No Faculty Conflicts', description: 'Faculty cannot be in two places at once' },
                { type: 'hard', title: 'Room Capacity', description: 'Enrolled students must not exceed room capacity' },
                { type: 'soft', title: 'Minimize Gaps', description: 'Prefer consecutive time slots for same faculty' },
                { type: 'soft', title: 'Preferred Times', description: 'Respect faculty time preferences' }
            ];

            container.innerHTML = constraints.map(constraint => `
                <div style="background: white; border-radius: 16px; padding: 2rem; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); border: 1px solid #e9ecef; margin-bottom: 1rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <div style="background: ${constraint.type === 'hard' ? '#f44336' : '#ff6d00'}; color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;">
                            ${constraint.type}
                        </div>
                        <button class="outline-btn small">Edit</button>
                    </div>
                    <h4 style="margin-bottom: 0.5rem;">${constraint.title}</h4>
                    <p style="color: #6c757d; margin: 0;">${constraint.description}</p>
                </div>
            `).join('');
        }
    }

    // Admin Analytics
    loadAdminAnalytics() {
        this.createRoomUtilizationChart();
    }

    createRoomUtilizationChart() {
        const ctx = document.getElementById('roomUtilizationChart');
        if (!ctx) return;

        if (this.charts.roomUtilization) {
            this.charts.roomUtilization.destroy();
        }

        this.charts.roomUtilization = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.data.rooms.map(r => r.name),
                datasets: [{
                    label: 'Utilization %',
                    data: [85, 92, 67, 78, 81],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        title: {
                            display: true,
                            text: 'Utilization %'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    // Modal Management
    setupModalHandlers() {
        const modal = document.getElementById('swapModal');
        const createSwapBtn = document.getElementById('createSwapBtn');
        const cancelSwapBtn = document.getElementById('cancelSwap');
        const submitSwapBtn = document.getElementById('submitSwap');
        const closeBtn = document.querySelector('.modal-close');

        if (createSwapBtn) {
            createSwapBtn.addEventListener('click', () => this.openSwapModal());
        }

        if (cancelSwapBtn) {
            cancelSwapBtn.addEventListener('click', () => this.closeSwapModal());
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeSwapModal());
        }

        if (submitSwapBtn) {
            submitSwapBtn.addEventListener('click', () => this.submitSwapRequest());
        }

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal || e.target.classList.contains('modal-backdrop')) {
                    this.closeSwapModal();
                }
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
                this.closeSwapModal();
            }
        });
    }

    openSwapModal() {
        const modal = document.getElementById('swapModal');
        const currentSlotSelect = document.getElementById('currentSlot');
        const preferredSlotSelect = document.getElementById('preferredSlot');

        // Populate options with user's current schedule
        const userTimetable = this.data.timetable.filter(t => 
            t.students.includes(this.currentUser.id)
        );

        const options = userTimetable.map(t => {
            const course = this.data.courses.find(c => c.id === t.courseId);
            return `<option value="${t.id}">${course.name} - ${t.day} ${t.startTime}-${t.endTime}</option>`;
        }).join('');

        currentSlotSelect.innerHTML = '<option value="">Select current slot...</option>' + options;
        preferredSlotSelect.innerHTML = '<option value="">Select preferred slot...</option>' + options;

        modal.classList.remove('hidden');
    }

    closeSwapModal() {
        const modal = document.getElementById('swapModal');
        modal.classList.add('hidden');
    }

    submitSwapRequest() {
        const currentSlot = document.getElementById('currentSlot').value;
        const preferredSlot = document.getElementById('preferredSlot').value;
        const reason = document.getElementById('swapReason').value;

        if (!currentSlot || !preferredSlot || !reason.trim()) {
            this.showMessage('Please fill in all fields', 'error');
            return;
        }

        const newRequest = {
            id: `SR${this.data.swapRequests.length + 1}`,
            requesterId: this.currentUser.id,
            originalSlot: currentSlot,
            requestedSlot: preferredSlot,
            status: 'pending',
            reason: reason.trim(),
            timestamp: new Date().toISOString()
        };

        this.data.swapRequests.push(newRequest);
        this.closeSwapModal();
        
        if (this.currentView === 'student-swaps') {
            this.loadStudentSwaps();
        }
        
        this.showMessage('Swap request submitted successfully!', 'success');
    }

    cancelSwapRequest(requestId) {
        this.data.swapRequests = this.data.swapRequests.filter(r => r.id !== requestId);
        this.loadStudentSwaps();
        this.showMessage('Swap request cancelled', 'info');
    }

    // Calendar Controls
    setupCalendarControls() {
        const prevWeekBtn = document.getElementById('prevWeek');
        const nextWeekBtn = document.getElementById('nextWeek');

        if (prevWeekBtn) {
            prevWeekBtn.addEventListener('click', () => this.navigateWeek(-1));
        }

        if (nextWeekBtn) {
            nextWeekBtn.addEventListener('click', () => this.navigateWeek(1));
        }
    }

    navigateWeek(direction) {
        const currentWeekSpan = document.getElementById('currentWeek');
        if (currentWeekSpan) {
            // Simple week navigation simulation
            const currentText = currentWeekSpan.textContent;
            const match = currentText.match(/Week of (\w+) (\d+), (\d+)/);
            if (match) {
                const month = match[1];
                const day = parseInt(match[2]);
                const year = parseInt(match[3]);
                const newDay = day + (direction * 7);
                currentWeekSpan.textContent = `Week of ${month} ${newDay}, ${year}`;
            }
        }
    }

    // Admin Handlers
    setupAdminHandlers() {
        const runOptimizationBtn = document.getElementById('runOptimization');
        const runSchedulerBtn = document.getElementById('runScheduler');
        const saveAvailabilityBtn = document.getElementById('saveAvailability');
        const addConstraintBtn = document.getElementById('addConstraint');

        if (runOptimizationBtn) {
            runOptimizationBtn.addEventListener('click', () => this.runOptimization());
        }

        if (runSchedulerBtn) {
            runSchedulerBtn.addEventListener('click', () => this.runScheduler());
        }

        if (saveAvailabilityBtn) {
            saveAvailabilityBtn.addEventListener('click', () => {
                this.showMessage('Availability preferences saved!', 'success');
            });
        }

        if (addConstraintBtn) {
            addConstraintBtn.addEventListener('click', () => {
                this.showMessage('Add Constraint feature coming soon!', 'info');
            });
        }
    }

    runOptimization() {
        const btn = document.getElementById('runOptimization');
        const originalText = btn.textContent;
        
        btn.textContent = '🔄 Running...';
        btn.classList.add('loading');

        setTimeout(() => {
            btn.textContent = originalText;
            btn.classList.remove('loading');
            this.showMessage('Optimization completed successfully! 94.9% success rate achieved.', 'success');
        }, 2500);
    }

    runScheduler() {
        const btn = document.getElementById('runScheduler');
        const originalText = btn.textContent;
        
        btn.textContent = '🔄 Processing...';
        btn.classList.add('loading');

        setTimeout(() => {
            btn.textContent = originalText;
            btn.classList.remove('loading');
            this.showMessage('AI Scheduler completed! Generated 3 optimal solutions.', 'success');
            if (this.currentView === 'admin-optimizer') {
                this.loadAdminOptimizer();
            }
        }, 3000);
    }

    // Tab Switching
    switchTab(tabId) {
        // Remove active class from all tabs and hide all content
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

        // Add active class to selected tab and show content
        const targetTabBtn = document.querySelector(`[data-tab="${tabId}"]`);
        const targetTabContent = document.getElementById(`${tabId}Tab`);
        
        if (targetTabBtn && targetTabContent) {
            targetTabBtn.classList.add('active');
            targetTabContent.classList.add('active');
        }
    }

    // Theme Toggle
    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (!themeToggle) return;
        
        const currentTheme = localStorage.getItem('theme') || 'light';
        
        document.documentElement.setAttribute('data-color-scheme', currentTheme);
        themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';

        themeToggle.addEventListener('click', () => {
            const newTheme = document.documentElement.getAttribute('data-color-scheme') === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-color-scheme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
            
            // Recreate charts with new theme
            setTimeout(() => this.recreateCharts(), 100);
        });
    }

    recreateCharts() {
        if (this.currentView === 'student-dashboard') {
            this.createStudentWeekChart();
        } else if (this.currentView === 'faculty-analytics') {
            this.createFacultyLoadChart();
        } else if (this.currentView === 'admin-overview') {
            this.createUtilizationChart();
        } else if (this.currentView === 'admin-analytics') {
            this.createRoomUtilizationChart();
        }
    }

    // Utility Methods
    getFacultyLoad(facultyId) {
        const classes = this.data.timetable.filter(t => t.instructorId === facultyId);
        return classes.length * 1.5; // Assume 1.5 hours per class
    }

    showMessage(message, type = 'info') {
        const messageDiv = document.createElement('div');
        const colors = {
            success: '#00c853',
            error: '#f44336',
            warning: '#ff6d00',
            info: '#2196f3'
        };
        
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 2001;
            background: ${colors[type] || colors.info};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            font-weight: 500;
            max-width: 400px;
            animation: slideIn 0.3s ease-out;
        `;
        
        messageDiv.textContent = message;
        
        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(messageDiv);

        setTimeout(() => {
            messageDiv.style.animation = 'slideIn 0.3s ease-out reverse';
            setTimeout(() => messageDiv.remove(), 300);
        }, 3000);
    }

    clearCharts() {
        Object.values(this.charts).forEach(chart => {
            if (chart && typeof chart.destroy === 'function') {
                chart.destroy();
            }
        });
        this.charts = {};
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.app = new SmartTimetableApp();
});