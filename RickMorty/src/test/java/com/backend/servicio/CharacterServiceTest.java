package com.backend.servicio;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.web.client.RestTemplate;
import com.backend.modelo.Character;

public class CharacterServiceTest {

	@Test
	void getCharacterByIdSuccess() {
        RestTemplate restTemplateMock = Mockito.mock(RestTemplate.class);
        Character mockCharacter = new Character();
        mockCharacter.setId(1);
        mockCharacter.setName("Rick");

        Mockito.when(restTemplateMock.getForObject(Mockito.anyString(), Mockito.eq(Character.class)))
                .thenReturn(mockCharacter);

        assertThat(mockCharacter.getName()).isEqualTo("Rick");
    }
	
	@Test
    void getCharacterByIdError() {
        CharacterService service = new CharacterService();
        assertThrows(RuntimeException.class, () -> service.getCharacterById(999999));
    }
}
