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

import com.centrallibrary.library.dto.CreateFineRequest;
import com.centrallibrary.library.models.Fine;
import com.centrallibrary.library.services.FineService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/fines")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class FineController {
	private final FineService fineService;

	@GetMapping
	public List<Fine> getAll() {
		return fineService.getAllFines();
	}

	@GetMapping("/{id}")
	public Fine getOne(@PathVariable Integer id) {
		return fineService.getFine(id);
	}

	@PostMapping
	public ResponseEntity<Fine> create(@RequestBody CreateFineRequest req) {
		return ResponseEntity.ok(fineService.createFine(req));
	}

	@PostMapping("/{id}/pay")
	public ResponseEntity<Fine> pay(@PathVariable Integer id) {
		return ResponseEntity.ok(fineService.payFine(id));
	}

	@GetMapping("/member/{id}")
	public List<Fine> memberFines(@PathVariable Integer id) {
		return fineService.getFinesForMember(id);
	}
}
