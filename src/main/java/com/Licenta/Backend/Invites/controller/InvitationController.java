package com.Licenta.Backend.Invites.controller;

import com.Licenta.Backend.Invites.model.Invitation;
import com.Licenta.Backend.Invites.service.InvitationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/invitations")
@RequiredArgsConstructor
public class InvitationController {

    private final InvitationService service;
    public InvitationController(InvitationService service){
        this.service=service;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Invitation create(@RequestBody Invitation inv) {
        return service.save(inv);
    }

    @GetMapping
    public List<Invitation> list() {
        return service.all();
    }

    @GetMapping("/{id}")
    public Invitation get(@PathVariable Long id) {
        return service.find(id);
    }

    @PutMapping("/{id}")
    public Invitation update(@PathVariable Long id,
                             @RequestBody Invitation patch) {
        return service.update(id, patch);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remove(@PathVariable Long id) {
        service.delete(id);
    }
}
