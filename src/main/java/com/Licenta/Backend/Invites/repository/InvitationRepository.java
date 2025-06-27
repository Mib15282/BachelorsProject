package com.Licenta.Backend.Invites.repository;

import com.Licenta.Backend.Invites.model.Invitation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InvitationRepository extends JpaRepository<Invitation, Long> {}
