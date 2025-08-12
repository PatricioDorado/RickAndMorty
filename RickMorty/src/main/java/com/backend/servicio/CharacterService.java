package com.backend.servicio;

import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import com.backend.modelo.Character;

import com.backend.modelo.CharacterResponse;

@Service
public class CharacterService {

    private final String BASE_URL = "https://rickandmortyapi.com/api/character";
    private final RestTemplate restem = new RestTemplate();

    public CharacterResponse getAllCharacters() {
        try {
            return restem.getForObject(BASE_URL, CharacterResponse.class);
        } catch (RestClientException e) {
            throw new RuntimeException("Error al obtener lista de personajes", e);
        }
    }

    public Character getCharacterById(int id) {
        try {
            ResponseEntity<Character> response = restem.exchange(
                    BASE_URL + "/" + id,
                    HttpMethod.GET,
                    null,
                    Character.class
            );

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                return response.getBody();
            } else {
                throw new RuntimeException("Personaje no encontrado con ID: " + id);
            }

        } catch (HttpClientErrorException.NotFound e) {
            throw new RuntimeException("Personaje no encontrado con ID: " + id);
        } catch (Exception e) {
            throw new RuntimeException("Error al obtener personaje: " + e.getMessage(), e);
        }
    }

    public CharacterResponse searchCharacterByName(String name) {
        try {
            return restem.getForObject(BASE_URL + "?name=" + name, CharacterResponse.class);
        } catch (HttpClientErrorException.NotFound e) {
            throw new RuntimeException("No se encontró personaje con el nombre: " + name);
        } catch (RestClientException e) {
            throw new RuntimeException("Error al buscar personaje por nombre", e);
        }
    }
}
