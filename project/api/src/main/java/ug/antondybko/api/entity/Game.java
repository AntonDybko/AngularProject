package ug.antondybko.api.entity;

import jakarta.persistence.*;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;
import ug.antondybko.api.entity.base.BaseEntity;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Entity
@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@EqualsAndHashCode(callSuper = true)
@Table(name = "games", schema = "public")
public class Game extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "title", nullable = false, unique = true)
    private String title;

    @Column(name = "author", nullable = false)
    private String author;

    @Column(name = "price", nullable = false)
    private BigDecimal price;

    @Column(name = "publishing_date", nullable = false)
    private LocalDate publishingDate;

    @EqualsAndHashCode.Exclude
    @OneToMany(mappedBy = "game", cascade = CascadeType.ALL)
    private List<Event> events;

    public void addEvents(List<Event> events) {
        this.events = events;
        this.events.forEach(c -> c.setGame(this));
    }

    public void addEvent(Event event) {
        event.setGame(this);
        this.events.add(event);
        //this.events.forEach(c -> c.setGame(this));
    }
}
