package com.example.Notes.web;

import com.example.Notes.dto.NoteRequest;
import com.example.Notes.dto.NoteResponse;
import com.example.Notes.model.Note;
import com.example.Notes.model.User;
import com.example.Notes.repository.NoteRepository;
import com.example.Notes.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.Valid;
import org.springframework.dao.OptimisticLockingFailureException;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/notes")
public class NoteController {
    private final NoteRepository notes;
    private final UserRepository users;

    public NoteController(NoteRepository notes, UserRepository users) {
        this.notes = notes; this.users = users;
    }
    private User me(Authentication auth) {
        return users.findByUsername(auth.getName()).orElseThrow();
    }
    @GetMapping
    public List<NoteResponse> list(Authentication auth) {
        return notes.findByUserOrderByIdDesc(me(auth)).stream()
                .map(n -> new NoteResponse(n.getId(), n.getTitle(),
                        n.getContent(), n.getVersion()))
                .toList();
    }
    @PostMapping
    public NoteResponse create(Authentication auth, @Valid @RequestBody
    NoteRequest req) {
        Note n = new Note();
        n.setTitle(req.title());
        n.setContent(req.content());
        n.setUser(me(auth));
        Note saved = notes.save(n);
        return new NoteResponse(saved.getId(), saved.getTitle(),
                saved.getContent(), saved.getVersion());
    }
    @PutMapping("/{id}")
    public NoteResponse update(Authentication auth, @PathVariable Long id,
                               @Valid @RequestBody NoteRequest req) {
        Note n = notes.findById(id).orElseThrow(() -> new
                EntityNotFoundException("Note not found"));
        if (!n.getUser().getUsername().equals(auth.getName())) throw new
                EntityNotFoundException("Note not found");
// optimistic locking: client must send version
        if (req.version() == null || !req.version().equals(n.getVersion())) {
            throw new OptimisticLockingFailureException("Version mismatch");
        }
        n.setTitle(req.title());
        n.setContent(req.content());
        Note saved = notes.save(n);
        return new NoteResponse(saved.getId(), saved.getTitle(),
                saved.getContent(), saved.getVersion());
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(Authentication auth, @PathVariable Long
            id) {
        Note n = notes.findById(id).orElseThrow(() -> new

                EntityNotFoundException("Note not found"));
        if (!n.getUser().getUsername().equals(auth.getName())) throw new
                EntityNotFoundException("Note not found");
        notes.delete(n);
        return ResponseEntity.ok().build();
    }
}
