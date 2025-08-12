package com.backend.controlador;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.backend.modelo.CharacterResponse;
import com.backend.servicio.CharacterService;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/characters")
public class CharacterController {

	private final CharacterService ser;
	
	public CharacterController(CharacterService ser) {
		this.ser = ser;
	}
	
	@GetMapping
	public ResponseEntity<CharacterResponse> getAll() {
		return ResponseEntity.ok(ser.getAllCharacters());
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<com.backend.modelo.Character> getById(@PathVariable int id) {
		return ResponseEntity.ok(ser.getCharacterById(id));
	}
	
	@GetMapping("/search")
	public ResponseEntity<CharacterResponse> search(@RequestParam String name) {
		return ResponseEntity.ok(ser.searchCharacterByName(name));
	}
}
