package com.example.eventmanagement.entity;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name="registrations")
public class Registration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="user_id")
    private User user;

    @ManyToOne
    @JoinColumn(name="event_id")
    private Event event;

    private LocalDateTime registrationDate;
    private String status;
}
