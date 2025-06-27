package com.Licenta.Backend.Invites.service;

import com.Licenta.Backend.Invites.model.Invitation;
import com.Licenta.Backend.Invites.repository.InvitationRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional

public class InvitationService {

    private final InvitationRepository repo;
    public InvitationService(InvitationRepository repo){
        this.repo=repo;
    }

    public Invitation save(Invitation inv) {            // create / update
        return repo.save(inv);
    }

    public List<Invitation> all() {
        return repo.findAll();
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    public Invitation find(Long id) {
        return repo.findById(id)
                .orElseThrow(() ->
                        new EntityNotFoundException("Invitation " + id + " not found"));
    }

    public Invitation update(Long id, Invitation patch) {
        Invitation existing = find(id);
        existing.setText(patch.getText());
        existing.setTemplateUrl(patch.getTemplateUrl());
        existing.setEventDate(patch.getEventDate());
        existing.setInviteList(patch.getInviteList());
        return repo.save(existing);
    }
}
