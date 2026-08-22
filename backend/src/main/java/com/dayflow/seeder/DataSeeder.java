package com.dayflow.seeder;

import com.dayflow.model.*;
import com.dayflow.repository.AttendanceRepository;
import com.dayflow.repository.EmployeeRepository;
import com.dayflow.repository.LeaveRequestRepository;
import com.dayflow.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final EmployeeRepository employeeRepository;
    private final AttendanceRepository attendanceRepository;
    private final LeaveRequestRepository leaveRequestRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository,
                      EmployeeRepository employeeRepository,
                      AttendanceRepository attendanceRepository,
                      LeaveRequestRepository leaveRequestRepository,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.employeeRepository = employeeRepository;
        this.attendanceRepository = attendanceRepository;
        this.leaveRequestRepository = leaveRequestRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        // Ensure Admin account exists
        if (!userRepository.existsByEmail("admin@dayflow.com")) {
            User adminUser = new User("ADM-001", "admin@dayflow.com", passwordEncoder.encode("AdminPass123!"), UserRole.ROLE_ADMIN, "Eleanor Vance");
            adminUser = userRepository.save(adminUser);
            Employee adminEmp = new Employee(adminUser, "Human Resources", "Head of HR & Admin", "+1 (555) 902-1100", "742 Evergreen Terrace", LocalDate.now().minusYears(3), new BigDecimal("110000"), new BigDecimal("25000"), new BigDecimal("10000"));
            employeeRepository.save(adminEmp);
            System.out.println(">>> DataSeeder: Admin account (admin@dayflow.com) seeded.");
        }

        // Ensure HR account exists
        if (!userRepository.existsByEmail("hr@dayflow.com")) {
            User hrUser = new User("HR-001", "hr@dayflow.com", passwordEncoder.encode("HRPass123!"), UserRole.ROLE_HR, "Hannah Ross");
            hrUser = userRepository.save(hrUser);
            Employee hrEmp = new Employee(hrUser, "Human Resources", "HR Operations Lead", "+1 (555) 801-2299", "100 Corporate Plaza, Austin, TX", LocalDate.now().minusYears(2), new BigDecimal("95000"), new BigDecimal("20000"), new BigDecimal("8000"));
            employeeRepository.save(hrEmp);
            System.out.println(">>> DataSeeder: HR account (hr@dayflow.com) seeded.");
        }

        if (employeeRepository.count() > 2) {
            System.out.println(">>> DataSeeder: Database already populated with employee records.");
            return;
        }

        System.out.println(">>> DataSeeder: Populating employee accounts and attendance logs...");

        List<Employee> seededEmployees = new ArrayList<>();

        Object[][] empData = {
                {"EMP-1001", "alex.dev@dayflow.com", "UserPass123!", "Alex Rivera", "Engineering", "Senior Full-Stack Engineer", "+1 (555) 234-5678", "42 Innovation Way, Austin, TX", new BigDecimal("85000"), new BigDecimal("15000"), new BigDecimal("6000")},
                {"EMP-1002", "sarah.j@dayflow.com", "UserPass123!", "Sarah Jenkins", "Design", "Lead Product Designer", "+1 (555) 345-6789", "88 Creative Studio Blvd, Austin, TX", new BigDecimal("78000"), new BigDecimal("14000"), new BigDecimal("5500")},
                {"EMP-1003", "david.v@dayflow.com", "UserPass123!", "David Vance", "Marketing", "Growth Strategist", "+1 (555) 456-7890", "15 Market Square, Chicago, IL", new BigDecimal("72000"), new BigDecimal("12000"), new BigDecimal("5000")},
                {"EMP-1004", "emily.c@dayflow.com", "UserPass123!", "Emily Chen", "Finance", "Senior Financial Analyst", "+1 (555) 567-8901", "300 Wall Street, New York, NY", new BigDecimal("92000"), new BigDecimal("18000"), new BigDecimal("7000")},
                {"EMP-1005", "michael.b@dayflow.com", "UserPass123!", "Michael Brown", "Engineering", "DevOps Engineer", "+1 (555) 678-9012", "500 Cloud Parkway, Seattle, WA", new BigDecimal("88000"), new BigDecimal("16000"), new BigDecimal("6500")}
        };

        for (Object[] row : empData) {
            String email = (String) row[1];
            if (!userRepository.existsByEmail(email)) {
                User u = new User((String) row[0], email, passwordEncoder.encode((String) row[2]), UserRole.ROLE_EMPLOYEE, (String) row[3]);
                u = userRepository.save(u);
                Employee emp = new Employee(u, (String) row[4], (String) row[5], (String) row[6], (String) row[7], LocalDate.now().minusMonths(18), (BigDecimal) row[8], (BigDecimal) row[9], (BigDecimal) row[10]);
                seededEmployees.add(employeeRepository.save(emp));
            }
        }

        // Seed Attendance Records
        LocalDate today = LocalDate.now();
        for (Employee emp : seededEmployees) {
            for (int i = 13; i >= 0; i--) {
                LocalDate date = today.minusDays(i);
                if (date.getDayOfWeek().getValue() >= 6) continue;

                AttendanceStatus status;
                LocalTime checkIn = null;
                LocalTime checkOut = null;

                if (i % 7 == 2) {
                    status = AttendanceStatus.ABSENT;
                } else if (i % 5 == 1) {
                    status = AttendanceStatus.HALF_DAY;
                    checkIn = LocalTime.of(9, 15);
                    checkOut = LocalTime.of(13, 30);
                } else if (i == 4 && emp.getUser().getEmail().contains("sarah")) {
                    status = AttendanceStatus.LEAVE;
                } else {
                    status = AttendanceStatus.PRESENT;
                    checkIn = LocalTime.of(8, 55).plusMinutes(i % 10);
                    checkOut = LocalTime.of(17, 30).plusMinutes(i % 15);
                }

                Attendance attendance = new Attendance(emp, date, checkIn, checkOut, status);
                attendanceRepository.save(attendance);
            }
        }

        if (!seededEmployees.isEmpty()) {
            Employee alex = seededEmployees.get(0);
            Attendance alexToday = new Attendance(alex, today, LocalTime.of(9, 2), null, AttendanceStatus.PRESENT);
            attendanceRepository.save(alexToday);

            LeaveRequest req1 = new LeaveRequest(seededEmployees.get(0), LeaveType.PAID, today.plusDays(5), today.plusDays(7), "Annual family vacation trip to Denver.");
            leaveRequestRepository.save(req1);
        }

        System.out.println(">>> DataSeeder: Seeding completed successfully!");
    }
}
