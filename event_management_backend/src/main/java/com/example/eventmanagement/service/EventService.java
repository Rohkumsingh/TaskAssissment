package com.example.eventmanagement.service;

import com.example.eventmanagement.entity.Event;

public interface EventService {
    Event createEvent(Event event);
    List<Event> getAllEvents();
    void deleteEvent(Long id);
}
