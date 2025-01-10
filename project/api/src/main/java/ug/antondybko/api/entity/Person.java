package ug.antondybko.api.entity;

import jakarta.persistence.*;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;
import ug.antondybko.api.entity.base.BaseEntity;

import java.time.LocalDate;

/**
 * Person entity class.
 */
@Entity
@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@EqualsAndHashCode(callSuper = true)
@Table(name = "persons", schema = "public")
@Inheritance(strategy = InheritanceType.JOINED)
public class Person extends BaseEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "name", nullable = false)
  private String name;

  @Column(name = "surname", nullable = false)
  private String surname;

  @Column(name = "birth_date", nullable = false)
  private LocalDate birthDate;

  @OneToOne(mappedBy = "person")
  private User user;

  @Column(name = "phone")
  private String phone;
}
