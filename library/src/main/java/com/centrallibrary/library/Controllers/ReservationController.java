package com.centrallibrary.library.Controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.centrallibrary.library.dto.CreateReservationRequest;
import com.centrallibrary.library.models.Reservation;
import com.centrallibrary.library.services.ReservationService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/reservations")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class ReservationController {
//	private final ReservationService reservationService;
//
//    @GetMapping
//    public List<Reservation> getAll() { ... }
//
//    @PostMapping
//    public Reservation create(@RequestBody CreateReservationRequest req) { ... }
//
//    @PostMapping("/{id}/cancel")
//    public Reservation cancel(@PathVariable Integer id) { ... }
//
//    @PostMapping("/{id}/fulfill")
//    public Reservation fulfill(@PathVariable Integer id) { ... }
//}
	private final ReservationService reservationService;

    @GetMapping
    public List<Reservation> getAll() {
        return reservationService.getAllReservations();
    }

    @GetMapping("/{id}")
    public Reservation getOne(@PathVariable Integer id) {
        return reservationService.getReservation(id);
    }

    @PostMapping
    public ResponseEntity<Reservation> create(@RequestBody CreateReservationRequest request) {
        Reservation res = reservationService.createReservation(request);
        return ResponseEntity.ok(res);
    }

    @PostMapping("/{id}/cancel")
    public ResponseEntity<Reservation> cancel(@PathVariable Integer id) {
        Reservation res = reservationService.cancelReservation(id);
        return ResponseEntity.ok(res);
    }

    @PostMapping("/{id}/fulfill")
    public ResponseEntity<Reservation> fulfill(@PathVariable Integer id) {
        Reservation res = reservationService.fulfillReservation(id);
        return ResponseEntity.ok(res);
    }
}
