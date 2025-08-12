import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CharacterService } from './character.service';
import { CharacterResponse } from '../modelos/character.model';

describe('CharacterService', () => {
  let service: CharacterService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CharacterService]
    });
    service = TestBed.inject(CharacterService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('debería obtener personajes', () => {
    const mockResponse: CharacterResponse = { info: { count: 1, pages: 1, next: '', prev: '' }, results: [] };

    service.getAllCharacters().subscribe(res => {
      expect(res.info.count).toBe(1);
    });

    const req = httpMock.expectOne('http://localhost:8085/api/characters');
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });
});