# Event Calendar

> A calendar of events with month, week, day, agenda, year and resource timeline views, closed days, week numbers, day links, range loading, drag and drop, and custom chips and cards.
<!-- category: Date and time -->

## Installation

- button
- dialog, field and input (only for the form example)
- card (only for the details example)

## Usage

Put one `EventCalendar:Item` per event inside the calendar, with dates as `YYYY-MM-DDTHH:mm` (or `YYYY-MM-DD` for an event of the whole day).

```twig
<twig:EventCalendar view="week" :editable="true">
    <twig:EventCalendar:Item title="Stand-up" start="2026-11-26T09:00" end="2026-11-26T09:30" color="blue" />
    <twig:EventCalendar:Item title="Offsite" start="2026-11-27" color="slate" />
</twig:EventCalendar>
```

The calendar draws itself in the browser from its items. An item is a hidden element: add, change or remove one (for example from a script, or after a Turbo or Live Component update) and the calendar redraws. Dropping an event writes its new dates to the item.

## Examples

### All Views

Month, week, day and agenda, with the switcher. Overlapping events share the width of their column; the "+N more" link of a crowded day opens it. Click an event to fire `event-calendar:select`.

<!-- height: 560 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
{% set w0 = 'monday this week'|date('Y-m-d') %}
{% set w1 = 'monday this week'|date_modify('+1 day')|date('Y-m-d') %}
{% set w2 = 'monday this week'|date_modify('+2 days')|date('Y-m-d') %}
{% set w3 = 'monday this week'|date_modify('+3 days')|date('Y-m-d') %}
{% set w4 = 'monday this week'|date_modify('+4 days')|date('Y-m-d') %}
<twig:EventCalendar>
    <twig:EventCalendar:Item title="Stand-up" :start="w0 ~ 'T09:00'" :end="w0 ~ 'T09:30'" color="blue" />
    <twig:EventCalendar:Item title="Design review" :start="w1 ~ 'T10:00'" :end="w1 ~ 'T11:30'" color="violet" />
    <twig:EventCalendar:Item title="Lunch with Ada" :start="w2 ~ 'T12:00'" :end="w2 ~ 'T13:00'" color="green" />
    <twig:EventCalendar:Item title="Planning" :start="w2 ~ 'T14:00'" :end="w2 ~ 'T16:00'" color="amber" />
    <twig:EventCalendar:Item title="Retro" :start="w2 ~ 'T14:30'" :end="w2 ~ 'T15:30'" color="blue" />
    <twig:EventCalendar:Item title="Release" :start="w3 ~ 'T15:00'" :end="w3 ~ 'T16:00'" color="red" />
    <twig:EventCalendar:Item title="Offsite" :start="w4" :end="w4" color="slate" />
    <twig:EventCalendar:Item title="Call" :start="today ~ 'T11:00'" :end="today ~ 'T11:45'" color="green" />
</twig:EventCalendar>
```

### Month

Only the month view.

<!-- height: 460 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
{% set w0 = 'monday this week'|date('Y-m-d') %}
{% set w1 = 'monday this week'|date_modify('+1 day')|date('Y-m-d') %}
{% set w2 = 'monday this week'|date_modify('+2 days')|date('Y-m-d') %}
{% set w3 = 'monday this week'|date_modify('+3 days')|date('Y-m-d') %}
{% set w4 = 'monday this week'|date_modify('+4 days')|date('Y-m-d') %}
<twig:EventCalendar view="month" :views="['month']">
    <twig:EventCalendar:Item title="Stand-up" :start="w0 ~ 'T09:00'" :end="w0 ~ 'T09:30'" color="blue" />
    <twig:EventCalendar:Item title="Design review" :start="w1 ~ 'T10:00'" :end="w1 ~ 'T11:30'" color="violet" />
    <twig:EventCalendar:Item title="Lunch with Ada" :start="w2 ~ 'T12:00'" :end="w2 ~ 'T13:00'" color="green" />
    <twig:EventCalendar:Item title="Planning" :start="w2 ~ 'T14:00'" :end="w2 ~ 'T16:00'" color="amber" />
    <twig:EventCalendar:Item title="Retro" :start="w2 ~ 'T14:30'" :end="w2 ~ 'T15:30'" color="blue" />
    <twig:EventCalendar:Item title="Release" :start="w3 ~ 'T15:00'" :end="w3 ~ 'T16:00'" color="red" />
    <twig:EventCalendar:Item title="Offsite" :start="w4" :end="w4" color="slate" />
    <twig:EventCalendar:Item title="Call" :start="today ~ 'T11:00'" :end="today ~ 'T11:45'" color="green" />
</twig:EventCalendar>
```

### Week

Seven columns and a time grid; all-day events sit in the row above it.

<!-- height: 560 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
{% set w0 = 'monday this week'|date('Y-m-d') %}
{% set w1 = 'monday this week'|date_modify('+1 day')|date('Y-m-d') %}
{% set w2 = 'monday this week'|date_modify('+2 days')|date('Y-m-d') %}
{% set w3 = 'monday this week'|date_modify('+3 days')|date('Y-m-d') %}
{% set w4 = 'monday this week'|date_modify('+4 days')|date('Y-m-d') %}
<twig:EventCalendar view="week" :views="['week']">
    <twig:EventCalendar:Item title="Stand-up" :start="w0 ~ 'T09:00'" :end="w0 ~ 'T09:30'" color="blue" />
    <twig:EventCalendar:Item title="Design review" :start="w1 ~ 'T10:00'" :end="w1 ~ 'T11:30'" color="violet" />
    <twig:EventCalendar:Item title="Lunch with Ada" :start="w2 ~ 'T12:00'" :end="w2 ~ 'T13:00'" color="green" />
    <twig:EventCalendar:Item title="Planning" :start="w2 ~ 'T14:00'" :end="w2 ~ 'T16:00'" color="amber" />
    <twig:EventCalendar:Item title="Retro" :start="w2 ~ 'T14:30'" :end="w2 ~ 'T15:30'" color="blue" />
    <twig:EventCalendar:Item title="Release" :start="w3 ~ 'T15:00'" :end="w3 ~ 'T16:00'" color="red" />
    <twig:EventCalendar:Item title="Offsite" :start="w4" :end="w4" color="slate" />
    <twig:EventCalendar:Item title="Call" :start="today ~ 'T11:00'" :end="today ~ 'T11:45'" color="green" />
</twig:EventCalendar>
```

### Day

One column for the day.

<!-- height: 520 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
{% set w0 = 'monday this week'|date('Y-m-d') %}
{% set w1 = 'monday this week'|date_modify('+1 day')|date('Y-m-d') %}
{% set w2 = 'monday this week'|date_modify('+2 days')|date('Y-m-d') %}
{% set w3 = 'monday this week'|date_modify('+3 days')|date('Y-m-d') %}
{% set w4 = 'monday this week'|date_modify('+4 days')|date('Y-m-d') %}
<twig:EventCalendar view="day" :views="['day']">
    <twig:EventCalendar:Item title="Stand-up" :start="w0 ~ 'T09:00'" :end="w0 ~ 'T09:30'" color="blue" />
    <twig:EventCalendar:Item title="Design review" :start="w1 ~ 'T10:00'" :end="w1 ~ 'T11:30'" color="violet" />
    <twig:EventCalendar:Item title="Lunch with Ada" :start="w2 ~ 'T12:00'" :end="w2 ~ 'T13:00'" color="green" />
    <twig:EventCalendar:Item title="Planning" :start="w2 ~ 'T14:00'" :end="w2 ~ 'T16:00'" color="amber" />
    <twig:EventCalendar:Item title="Retro" :start="w2 ~ 'T14:30'" :end="w2 ~ 'T15:30'" color="blue" />
    <twig:EventCalendar:Item title="Release" :start="w3 ~ 'T15:00'" :end="w3 ~ 'T16:00'" color="red" />
    <twig:EventCalendar:Item title="Offsite" :start="w4" :end="w4" color="slate" />
    <twig:EventCalendar:Item title="Call" :start="today ~ 'T11:00'" :end="today ~ 'T11:45'" color="green" />
</twig:EventCalendar>
```

### Agenda

The events of the month as a list, grouped by day.

<!-- height: 460 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
{% set w0 = 'monday this week'|date('Y-m-d') %}
{% set w1 = 'monday this week'|date_modify('+1 day')|date('Y-m-d') %}
{% set w2 = 'monday this week'|date_modify('+2 days')|date('Y-m-d') %}
{% set w3 = 'monday this week'|date_modify('+3 days')|date('Y-m-d') %}
{% set w4 = 'monday this week'|date_modify('+4 days')|date('Y-m-d') %}
<twig:EventCalendar view="agenda" :views="['agenda']">
    <twig:EventCalendar:Item title="Stand-up" :start="w0 ~ 'T09:00'" :end="w0 ~ 'T09:30'" color="blue" />
    <twig:EventCalendar:Item title="Design review" :start="w1 ~ 'T10:00'" :end="w1 ~ 'T11:30'" color="violet" />
    <twig:EventCalendar:Item title="Lunch with Ada" :start="w2 ~ 'T12:00'" :end="w2 ~ 'T13:00'" color="green" />
    <twig:EventCalendar:Item title="Planning" :start="w2 ~ 'T14:00'" :end="w2 ~ 'T16:00'" color="amber" />
    <twig:EventCalendar:Item title="Retro" :start="w2 ~ 'T14:30'" :end="w2 ~ 'T15:30'" color="blue" />
    <twig:EventCalendar:Item title="Release" :start="w3 ~ 'T15:00'" :end="w3 ~ 'T16:00'" color="red" />
    <twig:EventCalendar:Item title="Offsite" :start="w4" :end="w4" color="slate" />
    <twig:EventCalendar:Item title="Call" :start="today ~ 'T11:00'" :end="today ~ 'T11:45'" color="green" />
</twig:EventCalendar>
```

### Room Bookings

With `resources`, the day view has one column per room; each item refers to its room with `resource`.

<!-- height: 540 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
<twig:EventCalendar view="day" :views="['day']" :resources="[{id: 'a', title: 'Room A'}, {id: 'b', title: 'Room B'}, {id: 'c', title: 'Room C'}]">
    <twig:EventCalendar:Item title="Board meeting" :start="today ~ 'T09:00'" :end="today ~ 'T10:30'" color="violet" resource="a" />
    <twig:EventCalendar:Item title="Interviews" :start="today ~ 'T10:00'" :end="today ~ 'T12:00'" color="green" resource="b" />
    <twig:EventCalendar:Item title="Training" :start="today ~ 'T13:00'" :end="today ~ 'T16:00'" color="amber" resource="c" />
    <twig:EventCalendar:Item title="Sync" :start="today ~ 'T14:00'" :end="today ~ 'T14:30'" color="blue" resource="a" />
</twig:EventCalendar>
```

### Drag To Reschedule

`editable` lets events be dragged to another day (month) or another time and column (week, day). `event-calendar:move` is fired first and can be cancelled; the new dates are in its detail, and the item's `data-start` and `data-end` are updated.

<!-- height: 640 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
{% set w0 = 'monday this week'|date('Y-m-d') %}
{% set w1 = 'monday this week'|date_modify('+1 day')|date('Y-m-d') %}
{% set w2 = 'monday this week'|date_modify('+2 days')|date('Y-m-d') %}
{% set w3 = 'monday this week'|date_modify('+3 days')|date('Y-m-d') %}
{% set w4 = 'monday this week'|date_modify('+4 days')|date('Y-m-d') %}
<div class="grid gap-2">
    <twig:EventCalendar id="ec-drag" view="week" :views="['week', 'month']" :editable="true">
        <twig:EventCalendar:Item title="Stand-up" :start="w0 ~ 'T09:00'" :end="w0 ~ 'T09:30'" color="blue" />
        <twig:EventCalendar:Item title="Design review" :start="w1 ~ 'T10:00'" :end="w1 ~ 'T11:30'" color="violet" />
        <twig:EventCalendar:Item title="Lunch with Ada" :start="w2 ~ 'T12:00'" :end="w2 ~ 'T13:00'" color="green" />
        <twig:EventCalendar:Item title="Planning" :start="w2 ~ 'T14:00'" :end="w2 ~ 'T16:00'" color="amber" />
        <twig:EventCalendar:Item title="Retro" :start="w2 ~ 'T14:30'" :end="w2 ~ 'T15:30'" color="blue" />
        <twig:EventCalendar:Item title="Release" :start="w3 ~ 'T15:00'" :end="w3 ~ 'T16:00'" color="red" />
        <twig:EventCalendar:Item title="Offsite" :start="w4" :end="w4" color="slate" />
        <twig:EventCalendar:Item title="Call" :start="today ~ 'T11:00'" :end="today ~ 'T11:45'" color="green" />
    </twig:EventCalendar>
    <p class="text-sm text-muted-foreground">
        Last move: <code id="ec-drag-out">none</code>
    </p>
</div>
<script>
    document.getElementById('ec-drag').addEventListener('event-calendar:move', (event) => {
        document.getElementById('ec-drag-out').textContent = event.detail.event.title + ' → ' + event.detail.start + ' / ' + event.detail.end;
    });
</script>
```

### Drag To Book

`creatable`: drag over free time in a room column to choose a slot. `event-calendar:create` carries the slot and the room; the script adds the booking by appending an item (a `div` with `data-event-calendar-target="item"` and the `data-title`, `data-start`, `data-end`, `data-color`, `data-resource` attributes) to the hidden `items` container.

<!-- height: 540 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
<twig:EventCalendar id="ec-book" view="day" :views="['day']" :resources="[{id: 'a', title: 'Room A'}, {id: 'b', title: 'Room B'}, {id: 'c', title: 'Room C'}]" :creatable="true" :editable="true">
    <twig:EventCalendar:Item title="Board meeting" :start="today ~ 'T09:00'" :end="today ~ 'T10:30'" color="violet" resource="a" />
    <twig:EventCalendar:Item title="Interviews" :start="today ~ 'T10:00'" :end="today ~ 'T12:00'" color="green" resource="b" />
</twig:EventCalendar>
<script>
    const add = (calendar, event) => {
        const item = document.createElement('div');
        item.dataset.eventCalendarTarget = 'item';
        Object.assign(item.dataset, event);
        calendar.querySelector('[data-event-calendar-target="items"]').append(item);
    };
    const book = document.getElementById('ec-book');
    book.addEventListener('event-calendar:create', (event) => {
        add(book, { title: 'New booking', start: event.detail.start, end: event.detail.end, resource: event.detail.resource, color: 'blue' });
    });
</script>
```

### Event Form Dialog

Creating an event opens a `Dialog` with a form: the slot that was dragged fills the dates, and the form adds the item.

<!-- height: 600 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
<twig:EventCalendar id="ec-form" view="week" :views="['week']" :creatable="true">
    <twig:EventCalendar:Item title="Stand-up" :start="today ~ 'T09:00'" :end="today ~ 'T09:30'" color="blue" />
</twig:EventCalendar>
<twig:Dialog id="ec-form-dialog">
    <twig:Dialog:Content>
        <form id="ec-form-fields" class="grid gap-4">
            <twig:Dialog:Header>
                <twig:Dialog:Title>
                    New event
                </twig:Dialog:Title>
                <twig:Dialog:Description>
                    The slot you chose is already filled in.
                </twig:Dialog:Description>
            </twig:Dialog:Header>
            <twig:Field>
                <twig:Field:Label for="ec-title">
                    Title
                </twig:Field:Label>
                <twig:Input id="ec-title" name="title" required />
            </twig:Field>
            <div class="grid grid-cols-2 gap-3">
                <twig:Field>
                    <twig:Field:Label for="ec-start">
                        Start
                    </twig:Field:Label>
                    <twig:Input id="ec-start" name="start" type="datetime-local" required />
                </twig:Field>
                <twig:Field>
                    <twig:Field:Label for="ec-end">
                        End
                    </twig:Field:Label>
                    <twig:Input id="ec-end" name="end" type="datetime-local" required />
                </twig:Field>
            </div>
            <twig:Dialog:Footer>
                <twig:Button type="submit">
                    Add event
                </twig:Button>
            </twig:Dialog:Footer>
        </form>
    </twig:Dialog:Content>
</twig:Dialog>
<script>
    const add = (calendar, event) => {
        const item = document.createElement('div');
        item.dataset.eventCalendarTarget = 'item';
        Object.assign(item.dataset, event);
        calendar.querySelector('[data-event-calendar-target="items"]').append(item);
    };
    const calendar = document.getElementById('ec-form');
    const form = document.getElementById('ec-form-fields');
    calendar.addEventListener('event-calendar:create', (event) => {
        form.elements.start.value = event.detail.start;
        form.elements.end.value = event.detail.end;
        document.getElementById('dialog-ec-form-dialog').showModal();
    });
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        add(calendar, { title: form.elements.title.value, start: form.elements.start.value, end: form.elements.end.value, color: 'violet' });
        form.reset();
        document.getElementById('dialog-ec-form-dialog').close();
    });
</script>
```

### Custom Event Chips

The `chip` block is the content of every chip, with `{title}`, `{time}`, `{color}`, `{resource}` and any key of the item's `data`.

<!-- height: 480 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
{% set w0 = 'monday this week'|date('Y-m-d') %}
{% set w1 = 'monday this week'|date_modify('+1 day')|date('Y-m-d') %}
{% set w2 = 'monday this week'|date_modify('+2 days')|date('Y-m-d') %}
{% set w3 = 'monday this week'|date_modify('+3 days')|date('Y-m-d') %}
{% set w4 = 'monday this week'|date_modify('+4 days')|date('Y-m-d') %}
<twig:EventCalendar view="month" :views="['month']">
    <twig:EventCalendar:Item title="Stand-up" :start="w0 ~ 'T09:00'" :end="w0 ~ 'T09:30'" color="blue" />
    <twig:EventCalendar:Item title="Design review" :start="w1 ~ 'T10:00'" :end="w1 ~ 'T11:30'" color="violet" />
    <twig:EventCalendar:Item title="Lunch with Ada" :start="w2 ~ 'T12:00'" :end="w2 ~ 'T13:00'" color="green" />
    <twig:EventCalendar:Item title="Planning" :start="w2 ~ 'T14:00'" :end="w2 ~ 'T16:00'" color="amber" />
    <twig:EventCalendar:Item title="Retro" :start="w2 ~ 'T14:30'" :end="w2 ~ 'T15:30'" color="blue" />
    <twig:EventCalendar:Item title="Release" :start="w3 ~ 'T15:00'" :end="w3 ~ 'T16:00'" color="red" />
    <twig:EventCalendar:Item title="Offsite" :start="w4" :end="w4" color="slate" />
    <twig:EventCalendar:Item title="Call" :start="today ~ 'T11:00'" :end="today ~ 'T11:45'" color="green" />
    <twig:block name="chip">
        <span class="flex items-center gap-1">
            <span class="size-1.5 shrink-0 rounded-full bg-current"></span>
            <span class="truncate font-medium">{title}</span>
            <span class="ml-auto shrink-0 opacity-70">{time}</span>
        </span>
    </twig:block>
</twig:EventCalendar>
```

### Item Data

`data` carries extra keys on an item; the `chip` block shows them as `{key}`, and they come back in the events of the calendar.

<!-- height: 420 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
<twig:EventCalendar view="agenda" :views="['agenda']">
    <twig:EventCalendar:Item title="Kick-off" :start="today ~ 'T09:00'" :end="today ~ 'T10:00'" color="violet" :data="{owner: 'Ada', room: 'Atrium'}" />
    <twig:EventCalendar:Item title="Review" :start="today ~ 'T11:00'" :end="today ~ 'T12:00'" color="green" :data="{owner: 'Grace', room: 'Studio'}" />
    <twig:block name="chip">
        <span class="flex items-center gap-2">
            <span class="font-medium">{title}</span>
            <span class="opacity-70">{owner} · {room}</span>
        </span>
    </twig:block>
</twig:EventCalendar>
```

### Colors

Six colors for the events, matched to the theme in light and dark.

<!-- height: 440 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
<twig:EventCalendar view="agenda" :views="['agenda']">
    <twig:EventCalendar:Item title="Blue" :start="today ~ 'T9:00'" :end="today ~ 'T10:00'" color="blue" />
    <twig:EventCalendar:Item title="Green" :start="today ~ 'T10:00'" :end="today ~ 'T11:00'" color="green" />
    <twig:EventCalendar:Item title="Red" :start="today ~ 'T11:00'" :end="today ~ 'T12:00'" color="red" />
    <twig:EventCalendar:Item title="Amber" :start="today ~ 'T12:00'" :end="today ~ 'T13:00'" color="amber" />
    <twig:EventCalendar:Item title="Violet" :start="today ~ 'T13:00'" :end="today ~ 'T14:00'" color="violet" />
    <twig:EventCalendar:Item title="Slate" :start="today ~ 'T14:00'" :end="today ~ 'T15:00'" color="slate" />
</twig:EventCalendar>
```

### Another Language

`locale` for the names of days and months, and a label prop for each text.

<!-- height: 560 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
{% set w0 = 'monday this week'|date('Y-m-d') %}
{% set w1 = 'monday this week'|date_modify('+1 day')|date('Y-m-d') %}
{% set w2 = 'monday this week'|date_modify('+2 days')|date('Y-m-d') %}
{% set w3 = 'monday this week'|date_modify('+3 days')|date('Y-m-d') %}
{% set w4 = 'monday this week'|date_modify('+4 days')|date('Y-m-d') %}
<twig:EventCalendar locale="fr" todayLabel="Aujourd'hui" previousLabel="Précédent" nextLabel="Suivant" monthLabel="Mois" weekLabel="Semaine" dayLabel="Jour" agendaLabel="Agenda" allDayLabel="Journée" noEventsLabel="Aucun événement" moreLabel="+{count} de plus" label="Calendrier">
    <twig:EventCalendar:Item title="Stand-up" :start="w0 ~ 'T09:00'" :end="w0 ~ 'T09:30'" color="blue" />
    <twig:EventCalendar:Item title="Design review" :start="w1 ~ 'T10:00'" :end="w1 ~ 'T11:30'" color="violet" />
    <twig:EventCalendar:Item title="Lunch with Ada" :start="w2 ~ 'T12:00'" :end="w2 ~ 'T13:00'" color="green" />
    <twig:EventCalendar:Item title="Planning" :start="w2 ~ 'T14:00'" :end="w2 ~ 'T16:00'" color="amber" />
    <twig:EventCalendar:Item title="Retro" :start="w2 ~ 'T14:30'" :end="w2 ~ 'T15:30'" color="blue" />
    <twig:EventCalendar:Item title="Release" :start="w3 ~ 'T15:00'" :end="w3 ~ 'T16:00'" color="red" />
    <twig:EventCalendar:Item title="Offsite" :start="w4" :end="w4" color="slate" />
    <twig:EventCalendar:Item title="Call" :start="today ~ 'T11:00'" :end="today ~ 'T11:45'" color="green" />
</twig:EventCalendar>
```

### Sunday First

`weekStart="0"` starts the weeks on Sunday.

<!-- height: 560 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
{% set w0 = 'monday this week'|date('Y-m-d') %}
{% set w1 = 'monday this week'|date_modify('+1 day')|date('Y-m-d') %}
{% set w2 = 'monday this week'|date_modify('+2 days')|date('Y-m-d') %}
{% set w3 = 'monday this week'|date_modify('+3 days')|date('Y-m-d') %}
{% set w4 = 'monday this week'|date_modify('+4 days')|date('Y-m-d') %}
<twig:EventCalendar weekStart="0" view="week" :views="['month', 'week']">
    <twig:EventCalendar:Item title="Stand-up" :start="w0 ~ 'T09:00'" :end="w0 ~ 'T09:30'" color="blue" />
    <twig:EventCalendar:Item title="Design review" :start="w1 ~ 'T10:00'" :end="w1 ~ 'T11:30'" color="violet" />
    <twig:EventCalendar:Item title="Lunch with Ada" :start="w2 ~ 'T12:00'" :end="w2 ~ 'T13:00'" color="green" />
    <twig:EventCalendar:Item title="Planning" :start="w2 ~ 'T14:00'" :end="w2 ~ 'T16:00'" color="amber" />
    <twig:EventCalendar:Item title="Retro" :start="w2 ~ 'T14:30'" :end="w2 ~ 'T15:30'" color="blue" />
    <twig:EventCalendar:Item title="Release" :start="w3 ~ 'T15:00'" :end="w3 ~ 'T16:00'" color="red" />
    <twig:EventCalendar:Item title="Offsite" :start="w4" :end="w4" color="slate" />
    <twig:EventCalendar:Item title="Call" :start="today ~ 'T11:00'" :end="today ~ 'T11:45'" color="green" />
</twig:EventCalendar>
```

### Business Hours

The time grid shows only 8:00 to 18:00, in steps of 15 minutes, with taller hours.

<!-- height: 620 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
{% set w0 = 'monday this week'|date('Y-m-d') %}
{% set w1 = 'monday this week'|date_modify('+1 day')|date('Y-m-d') %}
{% set w2 = 'monday this week'|date_modify('+2 days')|date('Y-m-d') %}
{% set w3 = 'monday this week'|date_modify('+3 days')|date('Y-m-d') %}
{% set w4 = 'monday this week'|date_modify('+4 days')|date('Y-m-d') %}
<twig:EventCalendar view="week" :views="['week']" :startHour="8" :endHour="18" :slotMinutes="15" :hourHeight="64" :editable="true" :creatable="true">
    <twig:EventCalendar:Item title="Stand-up" :start="w0 ~ 'T09:00'" :end="w0 ~ 'T09:30'" color="blue" />
    <twig:EventCalendar:Item title="Design review" :start="w1 ~ 'T10:00'" :end="w1 ~ 'T11:30'" color="violet" />
    <twig:EventCalendar:Item title="Lunch with Ada" :start="w2 ~ 'T12:00'" :end="w2 ~ 'T13:00'" color="green" />
    <twig:EventCalendar:Item title="Planning" :start="w2 ~ 'T14:00'" :end="w2 ~ 'T16:00'" color="amber" />
    <twig:EventCalendar:Item title="Retro" :start="w2 ~ 'T14:30'" :end="w2 ~ 'T15:30'" color="blue" />
    <twig:EventCalendar:Item title="Release" :start="w3 ~ 'T15:00'" :end="w3 ~ 'T16:00'" color="red" />
    <twig:EventCalendar:Item title="Offsite" :start="w4" :end="w4" color="slate" />
    <twig:EventCalendar:Item title="Call" :start="today ~ 'T11:00'" :end="today ~ 'T11:45'" color="green" />
</twig:EventCalendar>
```

### Events From Your Code

Items are plain elements: append one to the hidden `items` container, change its `data-` attributes or remove it, and the calendar redraws.

<!-- height: 620 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
{% set w0 = 'monday this week'|date('Y-m-d') %}
{% set w1 = 'monday this week'|date_modify('+1 day')|date('Y-m-d') %}
{% set w2 = 'monday this week'|date_modify('+2 days')|date('Y-m-d') %}
{% set w3 = 'monday this week'|date_modify('+3 days')|date('Y-m-d') %}
{% set w4 = 'monday this week'|date_modify('+4 days')|date('Y-m-d') %}
<div class="grid gap-2">
    <div class="flex gap-2">
        <twig:Button variant="outline" size="sm" id="ec-add">
            Add an event
        </twig:Button>
        <twig:Button variant="outline" size="sm" id="ec-clear">
            Remove all
        </twig:Button>
    </div>
    <twig:EventCalendar id="ec-code" view="week" :views="['week']" />
</div>
<script>
    const code = document.getElementById('ec-code');
    const items = code.querySelector('[data-event-calendar-target="items"]');
    document.getElementById('ec-add').addEventListener('click', () => {
        const count = items.children.length;
        const hour = String(9 + count % 8).padStart(2, '0');
        const day = new Date();
        const iso = day.getFullYear() + '-' + String(day.getMonth() + 1).padStart(2, '0') + '-' + String(day.getDate()).padStart(2, '0');
        const item = document.createElement('div');
        item.dataset.eventCalendarTarget = 'item';
        Object.assign(item.dataset, { title: 'Event ' + (count + 1), start: iso + 'T' + hour + ':00', end: iso + 'T' + hour + ':45', color: ['blue', 'green', 'amber', 'violet'][count % 4] });
        items.append(item);
    });
    document.getElementById('ec-clear').addEventListener('click', () => items.replaceChildren());
</script>
```

### Event Details

Selecting an event shows its details next to the calendar.

<!-- height: 520 -->

```twig
{% set today = 'now'|date('Y-m-d') %}
{% set w0 = 'monday this week'|date('Y-m-d') %}
{% set w1 = 'monday this week'|date_modify('+1 day')|date('Y-m-d') %}
{% set w2 = 'monday this week'|date_modify('+2 days')|date('Y-m-d') %}
{% set w3 = 'monday this week'|date_modify('+3 days')|date('Y-m-d') %}
{% set w4 = 'monday this week'|date_modify('+4 days')|date('Y-m-d') %}
<div class="grid gap-3 md:grid-cols-[1fr_14rem]">
    <twig:EventCalendar id="ec-select" view="agenda" :views="['agenda']">
        <twig:EventCalendar:Item title="Stand-up" :start="w0 ~ 'T09:00'" :end="w0 ~ 'T09:30'" color="blue" />
        <twig:EventCalendar:Item title="Design review" :start="w1 ~ 'T10:00'" :end="w1 ~ 'T11:30'" color="violet" />
        <twig:EventCalendar:Item title="Lunch with Ada" :start="w2 ~ 'T12:00'" :end="w2 ~ 'T13:00'" color="green" />
        <twig:EventCalendar:Item title="Planning" :start="w2 ~ 'T14:00'" :end="w2 ~ 'T16:00'" color="amber" />
        <twig:EventCalendar:Item title="Retro" :start="w2 ~ 'T14:30'" :end="w2 ~ 'T15:30'" color="blue" />
        <twig:EventCalendar:Item title="Release" :start="w3 ~ 'T15:00'" :end="w3 ~ 'T16:00'" color="red" />
        <twig:EventCalendar:Item title="Offsite" :start="w4" :end="w4" color="slate" />
        <twig:EventCalendar:Item title="Call" :start="today ~ 'T11:00'" :end="today ~ 'T11:45'" color="green" />
    </twig:EventCalendar>
    <twig:Card>
        <twig:Card:Header>
            <twig:Card:Title id="ec-select-title">
                Select an event
            </twig:Card:Title>
            <twig:Card:Description id="ec-select-text">
                Its details appear here.
            </twig:Card:Description>
        </twig:Card:Header>
    </twig:Card>
</div>
<script>
    document.getElementById('ec-select').addEventListener('event-calendar:select', (event) => {
        document.getElementById('ec-select-title').textContent = event.detail.event.title;
        document.getElementById('ec-select-text').textContent = event.detail.event.start + ' → ' + event.detail.event.end;
    });
</script>
```

### Site Planning (Read Only)

A read-only month for whole days: closed weekdays and dates are greyed and cannot be booked, and the number of a closed day is plain text, never a link or a button (Saturdays and the 17th here). Open days link to your page (middle and right click work), week numbers stay links, and "+N" is a link to the same page. Nothing here is `editable` or `creatable`, and `event-calendar:select` still fires.

<!-- height: 640 -->

```twig
{% set m = 'now'|date('Y-m') %}
<twig:EventCalendar
    view="month"
    :views="['month', 'week']"
    locale="en"
    :weekStart="1"
    :closedWeekdays="[6, 0]"
    :closedDates="[m ~ '-17']"
    closedLabel="Closed"
    dayHref="#day-{date}"
    :weekNumbers="true"
    weekHref="#week-{date}"
    :maxChips="2"
    weekNumberLabel="Wk"
    moreLabel="+{count}"
>
    <twig:EventCalendar:Item id="a" title="Airbus" :start="m ~ '-15'" :end="m ~ '-18'" color="blue" subtitle="Toulouse" />
    <twig:EventCalendar:Item id="b" title="Safran" :start="m ~ '-16'" color="green" subtitle="Bordeaux" />
    <twig:EventCalendar:Item id="c" title="Thales" :start="m ~ '-16'" color="amber" subtitle="Pessac" />
    <twig:EventCalendar:Item id="d" title="Dassault" :start="m ~ '-16'" color="violet" subtitle="Mérignac" />
    <twig:EventCalendar:Item id="e" title="Naval Group" :start="m ~ '-22'" :end="m ~ '-24'" color="red" />
</twig:EventCalendar>
```

### Day Links And Events

Without `dayHref`, `dayClickable` turns the number into a button that fires `event-calendar:day` (cancelable). With nobody cancelling it, the calendar opens the day view. Here a listener takes over.

<!-- height: 520 -->

```twig
{% set m = 'now'|date('Y-m') %}
<div class="grid gap-2">
    <p id="ec-day-out" class="text-sm text-muted-foreground">Click a day number.</p>
    <twig:EventCalendar id="ec-day" view="month" :views="['month']" :dayClickable="true">
        <twig:EventCalendar:Item title="Inspection" :start="m ~ '-12'" color="blue" />
    </twig:EventCalendar>
</div>
<script>
    document.getElementById('ec-day').addEventListener('event-calendar:day', (event) => {
        event.preventDefault();
        document.getElementById('ec-day-out').textContent = 'Day chosen: ' + event.detail.date;
    });
</script>
```

### Week Numbers

ISO week numbers: a column in the month view, a badge in the title of the week view. Without `weekHref`, `weekClickable` makes them buttons that fire `event-calendar:week` (`detail.date` is the first day of the week).

<!-- height: 520 -->

```twig
<twig:EventCalendar view="month" :views="['month', 'week']" :weekNumbers="true" :weekClickable="true" weekTitleLabel="Week {week}" />
```

### Configurable More Link

`maxChips` sets how many chips a day shows. `event-calendar:more` is cancelable: the default opens the day view, a listener can open its own panel instead.

<!-- height: 520 -->

```twig
{% set m = 'now'|date('Y-m') %}
<div class="grid gap-2">
    <p id="ec-more-out" class="text-sm text-muted-foreground">Click a "+N".</p>
    <twig:EventCalendar id="ec-more" view="month" :views="['month']" :maxChips="1" moreLabel="+{count} more">
        <twig:EventCalendar:Item title="Kick-off" :start="m ~ '-10T09:00'" color="blue" />
        <twig:EventCalendar:Item title="Review" :start="m ~ '-10T11:00'" color="green" />
        <twig:EventCalendar:Item title="Demo" :start="m ~ '-10T15:00'" color="amber" />
    </twig:EventCalendar>
</div>
<script>
    document.getElementById('ec-more').addEventListener('event-calendar:more', (event) => {
        event.preventDefault();
        document.getElementById('ec-more-out').textContent = event.detail.count + ' more on ' + event.detail.date;
    });
</script>
```

### Load By Range

`src` is called in GET with `from` and `to`, the first and last day actually shown (the neighbouring days of the month grid included), plus your `params`. It answers `EventCalendar:Item` markup, or JSON. Ranges already loaded are not asked again, and the page does not flicker. The docs site has no server, so this one answers from a `data:` URL; the query string is simply ignored.

<!-- height: 560 -->

```twig
{% set m = 'now'|date('Y-m') %}
{% set payload %}<div data-event-calendar-target="item" data-id="r1" data-title="From the server" data-start="{{ m }}-14" data-end="{{ m }}-16" data-color="violet"></div><div data-event-calendar-target="item" data-id="r2" data-title="Delivery" data-start="{{ m }}-20" data-color="green"></div>{% endset %}
<div class="grid gap-2">
    <p id="ec-range-out" class="text-sm text-muted-foreground">Waiting for the server.</p>
    <twig:EventCalendar id="ec-range" view="month" :views="['month', 'week']" :src="'data:text/html,' ~ payload|url_encode" :params="{team: 'north'}" loadingLabel="Loading" />
</div>
<script>
    const range = document.getElementById('ec-range');
    range.addEventListener('event-calendar:loaded', (event) => {
        document.getElementById('ec-range-out').textContent = event.detail.count + ' events for ' + event.detail.from + ' to ' + event.detail.to;
    });
</script>
```

### Load Error And Retry

When the request fails, the calendar keeps what it has, shows `errorLabel` with a retry button, and fires `event-calendar:error`. The element carries `data-loading` while a request runs, so you can style it.

<!-- height: 520 -->

```twig
<twig:EventCalendar view="month" :views="['month']" src="/missing-endpoint" errorLabel="Could not load the planning" retryLabel="Retry" />
```

### Address Bar Sync

`urlPattern` keeps the path up to date with `history.replaceState`: no navigation, no reload, the query string (your filters) and the history state of Turbo are kept. The view and date of the first draw come from the props.

<!-- height: 520 -->

```twig
<div class="grid gap-2">
    <p class="text-sm text-muted-foreground">
        Path of this frame:
        <code id="ec-url-out" class="text-foreground"></code>
    </p>
    <twig:EventCalendar id="ec-url" view="month" :views="['month', 'week', 'year']" urlPattern="/planning/{view}/{date}" />
</div>
<script>
    const show = () => document.getElementById('ec-url-out').textContent = location.pathname;
    document.getElementById('ec-url').addEventListener('event-calendar:change', show);
    show();
</script>
```

### Links And Rich Chips

An item with a `url` becomes an `<a>`. In the `chip` block, `{key}` is escaped; `{html:key}` is not, for a key of `data` that holds trusted HTML.

<!-- height: 520 -->

```twig
{% set m = 'now'|date('Y-m') %}
<twig:EventCalendar view="month" :views="['month']">
    <twig:EventCalendar:Item title="Airbus" :start="m ~ '-09'" :end="m ~ '-11'" color="blue" url="#airbus" subtitle="Toulouse" :data="{people: '<strong>4</strong> people'}" />
    <twig:EventCalendar:Item title="Safran" :start="m ~ '-13'" color="green" url="#safran" :data="{people: '<strong>2</strong> people'}" />
    <twig:block name="chip">
        <span class="flex items-center gap-1">
            <span class="truncate font-medium">{title}</span>
            <span class="ml-auto shrink-0 opacity-70">{html:people}</span>
        </span>
    </twig:block>
</twig:EventCalendar>
```

### Week Without Time Grid

At `timeGrid="false"` the week is seven free-height columns with a stack of cards per day (title, subtitle, badge), closed days greyed, and no hours axis. The `card` block replaces the default card.

<!-- height: 520 -->

```twig
{% set w0 = 'monday this week'|date('Y-m-d') %}
{% set w1 = 'monday this week'|date_modify('+1 day')|date('Y-m-d') %}
{% set w2 = 'monday this week'|date_modify('+2 days')|date('Y-m-d') %}
<twig:EventCalendar view="week" :views="['week', 'month']" :timeGrid="false" :closedWeekdays="[6, 0]" closedLabel="Closed" :weekNumbers="true">
    <twig:EventCalendar:Item title="Airbus" :start="w0" :end="w1" color="blue" subtitle="Toulouse" badge="4 people" />
    <twig:EventCalendar:Item title="Safran" :start="w1" color="green" subtitle="Bordeaux" badge="2 people" />
    <twig:EventCalendar:Item title="Thales" :start="w1" color="amber" subtitle="Pessac" badge="3 people" />
    <twig:EventCalendar:Item title="Dassault" :start="w2" color="violet" subtitle="Mérignac" />
</twig:EventCalendar>
```

### Year

Twelve mini-months with one dot per color and per day (3 at most), closed days greyed, a tooltip with the number of events on hover and focus, and arrows for ±1 year. The name of a month fires `event-calendar:month` (cancelable; the default opens the month view only if `month` is one of the `views`); a day follows the same path as `dayHref` / `event-calendar:day`.

<!-- height: 620 -->

```twig
{% set m = 'now'|date('Y-m') %}
<twig:EventCalendar view="year" :views="['year', 'month']" :closedWeekdays="[6, 0]" eventsLabel="{count} events" yearLabel="Year" dayHref="#day-{date}">
    <twig:EventCalendar:Item title="Audit" :start="m ~ '-03'" color="blue" />
    <twig:EventCalendar:Item title="Audit follow-up" :start="m ~ '-03'" color="green" />
    <twig:EventCalendar:Item title="Shutdown" :start="m ~ '-10'" :end="m ~ '-14'" color="red" />
    <twig:EventCalendar:Item title="Inventory" :start="m ~ '-24'" color="amber" />
</twig:EventCalendar>
```

### Resource Timeline

One row per resource, one column per day. Events with a `resource` span the days they cover, two events on the same resource stack on sub-lines, and a double booking carries `data-conflict` (a ring, and `conflictLabel` in the accessible name). Resources are grouped and foldable by `group` with a counter, and `searchable` adds a field that filters the rows. Clicking an empty cell fires `event-calendar:select` with `detail.resource` and `detail.date`. Closed days are shaded, their header carries `aria-disabled`, and the events are draggable: drop one on a Saturday or a Sunday and the cursor shows it is forbidden, nothing is moved and no `event-calendar:move` is fired. Only the day the event lands on counts, so an event that merely spans a closed day moves normally.

<!-- height: 620 -->

```twig
{% set w0 = 'monday this week'|date('Y-m-d') %}
{% set w1 = 'monday this week'|date_modify('+1 day')|date('Y-m-d') %}
{% set w2 = 'monday this week'|date_modify('+2 days')|date('Y-m-d') %}
{% set w3 = 'monday this week'|date_modify('+3 days')|date('Y-m-d') %}
{% set w5 = 'monday this week'|date_modify('+5 days')|date('Y-m-d') %}
{% set w8 = 'monday this week'|date_modify('+8 days')|date('Y-m-d') %}
<div class="grid gap-2">
    <p id="ec-time-out" class="text-sm text-muted-foreground">Click an empty cell or an event.</p>
    <twig:EventCalendar
        id="ec-time"
        view="time"
        :views="['time', 'month']"
        :timelineDays="14"
        :searchable="true"
        searchLabel="Search an employee"
        resourcesLabel="Employees"
        :closedWeekdays="[6, 0]"
        :editable="true"
        :timelineHeight="360"
        :resources="[
            {id: 'e1', title: 'Ada Lovelace', subtitle: 'Welder', group: 'Welders'},
            {id: 'e2', title: 'Grace Hopper', subtitle: 'Welder', group: 'Welders'},
            {id: 'e3', title: 'Alan Turing', subtitle: 'Painter', group: 'Painters'},
            {id: 'e4', title: 'Edsger Dijkstra', subtitle: 'Painter', group: 'Painters'},
            {id: 'e5', title: 'Linus Torvalds', subtitle: 'Foreman'}
        ]"
    >
        <twig:EventCalendar:Item id="t1" title="Airbus" :start="w0" :end="w2" resource="e1" color="blue" />
        <twig:EventCalendar:Item id="t2" title="Safran" :start="w1" :end="w3" resource="e1" color="green" />
        <twig:EventCalendar:Item id="t3" title="Thales" :start="w2" :end="w5" resource="e2" color="amber" />
        <twig:EventCalendar:Item id="t4" title="Dassault" :start="w3" :end="w8" resource="e3" color="violet" />
        <twig:EventCalendar:Item id="t5" title="Inspection" :start="w5" resource="e5" color="red" />
    </twig:EventCalendar>
</div>
<script>
    const timeline = document.getElementById('ec-time');
    timeline.addEventListener('event-calendar:select', (event) => {
        const { event: chosen, resource, date } = event.detail;
        document.getElementById('ec-time-out').textContent = (chosen ? chosen.title + ' · ' : 'Empty cell · ') + resource + ' · ' + date;
    });
</script>
```

### Large Timeline

500 resources, 31 days and 10 000 events, with windowed rows: only the rows in view (plus a margin) are in the DOM, so scrolling stays smooth. The events are added from a script.

<!-- height: 620 -->

```twig
{% set people = [] %}
{% for n in 1..500 %}
    {% set people = people|merge([{id: 'p' ~ n, title: 'Employee ' ~ n, subtitle: 'Team ' ~ (n % 12 + 1), group: 'Agency ' ~ (n % 5 + 1)}]) %}
{% endfor %}
{% set m = 'now'|date('Y-m') %}
<twig:EventCalendar id="ec-large" view="time" :views="['time']" :timelineDays="31" :searchable="true" :timelineHeight="480" :resources="people" :date="m ~ '-01'" resourcesLabel="Employees" />
<script>
    const large = document.getElementById('ec-large');
    const items = large.querySelector('[data-event-calendar-target="items"]');
    const month = '{{ m }}';
    const fragment = document.createDocumentFragment();
    for (let n = 0; n < 10000; n++) {
        const item = document.createElement('div');
        item.dataset.eventCalendarTarget = 'item';
        const day = 1 + (n * 7) % 26;
        Object.assign(item.dataset, { id: 'x' + n, title: 'Job ' + n, start: month + '-' + String(day).padStart(2, '0'), end: month + '-' + String(day + (n % 3)).padStart(2, '0'), resource: 'p' + (1 + n % 500), color: ['blue', 'green', 'amber', 'violet'][n % 4] });
        fragment.append(item);
    }
    items.append(fragment);
</script>
```

### Custom Colors

Besides the six named colors, `color="custom"` reads three CSS variables, set on the item with `background`, `border` and `text`, or once on the calendar with a `style`. The Tailwind scan of your controllers is not needed for them. `EventCalendar:Legend` draws a legend that follows the same colors.

<!-- height: 560 -->

```twig
{% set m = 'now'|date('Y-m') %}
<twig:EventCalendar view="month" :views="['month']" style="--event-calendar-chip-text: #1f2937">
    <twig:EventCalendar:Item title="Brand A" :start="m ~ '-08'" :end="m ~ '-10'" color="custom" background="#fde68a" border="#f59e0b" />
    <twig:EventCalendar:Item title="Brand B" :start="m ~ '-12'" color="custom" background="#bbf7d0" border="#22c55e" />
    <twig:EventCalendar:Item title="Brand C" :start="m ~ '-18'" color="custom" background="#fbcfe8" border="#ec4899" />
    <twig:block name="footer">
        <twig:EventCalendar:Legend :entries="[{label: 'Brand A', color: '#f59e0b'}, {label: 'Brand B', color: '#22c55e'}, {label: 'Brand C', color: '#ec4899'}, {label: 'Other', color: 'slate'}]" />
    </twig:block>
</twig:EventCalendar>
```

### Keyboard, Methods And Events

The month and year grids are `role="grid"`: arrows, Home, End, PageUp and PageDown move, Enter opens the day, and today has `aria-current="date"`. Change `data-event-calendar-date-value` or `data-event-calendar-view-value` (or call `goTo(date, view)` on the controller) to move the calendar from your code; `event-calendar:ready`, `event-calendar:change` and `event-calendar:loaded` tell the page what happens.

<!-- height: 640 -->

```twig
<div class="grid gap-2">
    <div class="flex flex-wrap gap-2">
        <twig:Button variant="outline" size="sm" id="ec-go-date">
            Go to 25 Dec 2026
        </twig:Button>
        <twig:Button variant="outline" size="sm" id="ec-go-year">
            Year view
        </twig:Button>
    </div>
    <p id="ec-keys-out" class="text-sm text-muted-foreground"></p>
    <twig:EventCalendar id="ec-keys" view="month" :views="['month', 'year']" />
</div>
<script>
    const keys = document.getElementById('ec-keys');
    const out = document.getElementById('ec-keys-out');
    keys.addEventListener('event-calendar:ready', () => out.textContent = 'ready');
    keys.addEventListener('event-calendar:change', (event) => out.textContent = event.detail.view + ' ' + event.detail.from + ' → ' + event.detail.to);
    document.getElementById('ec-go-date').addEventListener('click', () => keys.dataset.eventCalendarDateValue = '2026-12-25');
    document.getElementById('ec-go-year').addEventListener('click', () => keys.dataset.eventCalendarViewValue = 'year');
</script>
```

### Split Toolbar

The interface is built from small parts: `EventCalendar:Toolbar` is made of `Navigation`, `Title`, `Status`, `Search` and `ViewSwitcher`, and `Body` is where the view is drawn. Put your own bar in the `toolbar` block and arrange the parts as you like. The controller finds them by their targets, wherever they are.

<!-- height: 520 -->

```twig
{% set m = 'now'|date('Y-m') %}
<twig:EventCalendar view="month" :views="['month', 'week', 'year']" label="Planning">
    <twig:EventCalendar:Item title="Maintenance" :start="m ~ '-10'" :end="m ~ '-12'" color="amber" />
    <twig:block name="toolbar">
        <div class="flex flex-wrap items-center justify-between gap-2">
            <twig:EventCalendar:Title class="flex-none text-base" />
            <div class="flex items-center gap-2">
                <twig:EventCalendar:ViewSwitcher :views="['month', 'week', 'year']" label="Planning" />
                <twig:EventCalendar:Navigation />
            </div>
        </div>
    </twig:block>
</twig:EventCalendar>
```

### More Without Day View

Without `dayHref`, "+N" opens the day view only when `day` is one of the `views`. Here it is not: the event is still fired, so the page decides what to do. A closed day shows no "+N" link.

<!-- height: 520 -->

```twig
{% set m = 'now'|date('Y-m') %}
<div class="grid gap-2">
    <p id="ec-more2-out" class="text-sm text-muted-foreground">Click a "+N": the calendar stays on the month.</p>
    <twig:EventCalendar id="ec-more2" view="month" :views="['month']" :maxChips="1" moreLabel="+{count} more">
        <twig:EventCalendar:Item title="Kick-off" :start="m ~ '-10'" color="blue" />
        <twig:EventCalendar:Item title="Review" :start="m ~ '-10'" color="green" />
        <twig:EventCalendar:Item title="Demo" :start="m ~ '-10'" color="amber" />
    </twig:EventCalendar>
</div>
<script>
    document.getElementById('ec-more2').addEventListener('event-calendar:more', (event) => {
        document.getElementById('ec-more2-out').textContent = 'The page opens ' + event.detail.date + ' (' + event.detail.count + ' more)';
    });
</script>
```

### Server-Rendered First Period

The page already holds the items of the period shown, and `loadedFrom` / `loadedTo` say so. They must cover the days actually shown: in the month view the whole grid, from its first to its last cell (here the Monday of the first week to the Sunday of the last), not the calendar month. The `event-calendar:change` event gives that range as `detail.from` and `detail.to`. `src` is not called for that range, and an event that `src` sends back with the `id` of an item of the page is ignored, so nothing appears twice. Going to another period calls `src`; coming back calls nothing. Every event of `src` needs a unique `id`.

<!-- height: 600 -->

```twig
{% set m = 'now'|date('Y-m') %}
{% set payload %}<div data-event-calendar-target="item" data-id="s1" data-title="Server-rendered" data-start="{{ m }}-14" data-color="blue"></div><div data-event-calendar-target="item" data-id="n1" data-title="Next period" data-start="{{ 'first day of next month'|date('Y-m') }}-10" data-color="green"></div>{% endset %}
<div class="grid gap-2">
    <p id="ec-first-out" class="text-sm text-muted-foreground">No request yet.</p>
    <twig:EventCalendar
        id="ec-first"
        view="month"
        :views="['month']"
        :src="'data:text/html,' ~ payload|url_encode"
        :loadedFrom="(m ~ '-01')|date_modify('monday this week')|date('Y-m-d')"
        :loadedTo="(m ~ '-01')|date_modify('last day of this month')|date_modify('sunday this week')|date('Y-m-d')"
    >
        <twig:EventCalendar:Item id="s1" title="Server-rendered" :start="m ~ '-14'" color="blue" />
    </twig:EventCalendar>
</div>
<script>
    let requests = 0;
    const first = document.getElementById('ec-first');
    first.addEventListener('event-calendar:loaded', () => {
        requests++;
        document.getElementById('ec-first-out').textContent = requests + ' request(s) to src';
    });
</script>
```

## Accessibility

- Events are buttons (links when they have a `url`) named by their title and time, reachable with the keyboard; Enter fires `event-calendar:select`. The title of the period is a polite live region, so a screen reader announces the new period after the arrows are used.
- The month and the year are `role="grid"` with one tab stop: arrows move by day and week, Home and End go to the start and the end of the week, PageUp and PageDown change month, Enter opens the day. Today has `aria-current="date"`. The chips of the focused day join the tab order.
- Closed days carry `aria-disabled="true"` and `data-closed` (in the timeline, the day headers do, and the lanes are shaded by a single background layer); a double booking carries `data-conflict` and `conflictLabel` in its name.
- Each day of the year view is named by its date and its number of events, and a tooltip shows the number on hover and focus.
- The timeline is a scrollable region that can be focused. Its rows are drawn as you scroll, so only the rows in view are reachable with Tab: offer a list or a search for the rest (`searchable` filters them).
- While `src` loads, the root has `aria-busy="true"`; loading and errors are announced by a live region.
- Drag and drop (`editable`) and drag to book (`creatable`) are pointer features. For keyboard users, offer a form: fire the same action from a button of your own, and change the item from the `event-calendar:select` handler.
- All texts are props, none is written in the script, and the names of days and months follow `locale`.

## Extending

- `event-calendar:ready` once the first view is drawn.
- `event-calendar:select` when an event is chosen (`detail.event`, `detail.resource`, `detail.date`), and when an empty cell of the timeline is chosen (`detail.event` is `null`). Cancelable for an item with a `url`: call `preventDefault()` to stop the link.
- `event-calendar:move` (cancelable) when an event is dropped: `detail.event`, `detail.start`, `detail.end`, `detail.resource`. Call `preventDefault()` to refuse the move (for example when a room is already taken). Without it the calendar updates the `data-start`, `data-end` and `data-resource` of the item. Closed days refuse drops.
- `event-calendar:create` when a free slot is chosen: `detail.start`, `detail.end`, `detail.allDay`, `detail.resource`. The calendar does not add anything by itself: open a form, then add an item. Closed days never fire it.
- `event-calendar:change` when the view or the period changes: `detail.view`, `detail.date`, `detail.from` and `detail.to` (the range actually shown).
- `event-calendar:day` (cancelable): a day number was chosen, `detail.date`. With `dayHref`, `preventDefault()` stops the link.
- `event-calendar:week` (cancelable): a week number was chosen, `detail.date` (first day) and `detail.week`.
- `event-calendar:month` (cancelable): the name of a month of the year view was chosen, `detail.date`. It is always fired; the default opens the month view only when `month` is in `views`.
- `event-calendar:more` (cancelable): "+N" was chosen, `detail.date` and `detail.count`. It is always fired before anything happens. With `dayHref`, "+N" is a link to that page (`preventDefault()` stops it); without it, the default opens the day view when `day` is in `views`, and does nothing otherwise.
- `event-calendar:loaded` when `src` answered: `detail.from`, `detail.to`, `detail.count`. `event-calendar:error` when it failed: `detail.message`.

Methods of the controller: `goTo(date, view)` (also an action with `data-event-calendar-date-param` and `-view-param`), `refresh()` (forgets what was loaded and asks again), `retry()`, `previous()`, `next()`, `today()`. Changing `data-event-calendar-params-value` reloads the events.

### Loading from the server

Every event that `src` returns needs a unique `id`: two records with the same `id` are one event (a warning is logged once per answer), and an item written in the page wins over a record with the same `id`. Items without an `id` are never merged. `loadedFrom` and `loadedTo` tell the calendar which range the page already holds, so `src` is not called for it; `refresh()` forgets it like the other ranges.

`src` is called in GET with `?from=YYYY-MM-DD&to=YYYY-MM-DD` (both days included, the neighbouring days of a month grid too) and your `params` (an array becomes `key[]=a&key[]=b`). It answers `EventCalendar:Item` markup (`Content-Type: text/html`) or JSON: `[{id, title, start, end, color, resource, subtitle, badge, url, data}]`, or the same list under `events`. A request is cancelled when the period changes, loaded ranges are kept until `refresh()` or a change of `params`, and the items written in the page stay valid for every period. In Symfony, render the answer with the same Twig component: `<twig:EventCalendar:Item ... />` for each event.

### Keeping the address

`urlPattern` (`/planning/calendrier/{view}/{date}`) is written with `history.replaceState` after each change, keeping the query string, the hash and the history state, so Turbo does not navigate. The first draw uses the `view` and `date` props. The state is also written to the `data-` values of the element, so a page restored from the Turbo cache shows the same period.

### Colors

The named colors are Tailwind classes written in the controller: make sure your Tailwind build scans the controllers, or use `color="custom"`, which reads `--event-calendar-chip-bg`, `--event-calendar-chip-border` and `--event-calendar-chip-text` (set them per item with `background`, `border`, `text`, or once on the calendar with a `style`). Use `EventCalendar:Legend` for a legend. The `chip` block replaces the content of every chip; a double booking can also be styled with the `data-conflict` attribute.

### Placeholders

The `chip` and `card` blocks take `{title}`, `{time}`, `{color}`, `{resource}`, `{subtitle}`, `{badge}`, `{url}` and any key of `data`. `{key}` is escaped; `{html:key}` is inserted as is, so use it only for HTML you trust.

### Time zones and days

Dates have no time zone: `2026-06-16` is a day of the calendar, and days are counted without daylight saving drift. An event of whole days ends on its last day included (`end="2026-06-18"` covers the 18th).

## API

### `<twig:EventCalendar>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `month`, `week`, `day`, `agenda`, `year`, `time` | `month` | The view shown. |
| `views` | array | `month, week, day, agenda` | The views the user can switch to. |
| `date` | string or null | `null` | The date shown, as `YYYY-MM-DD`. Without it, today. |
| `weekStart` | integer | `1` | The first day of the week: 0 is Sunday, 1 is Monday. |
| `locale` | string | `en` | The locale of the day and month names and of the titles. |
| `resources` | array | `[]` | Rooms, people or sites: `id`, `title`, and for the timeline `subtitle` and `group`. Columns of the day view, rows of the timeline. |
| `editable` | bool | `false` | Events can be dragged to another day, time or resource. |
| `creatable` | bool | `false` | Dragging over free time, or clicking an open day or timeline cell, fires `event-calendar:create`. |
| `startHour` | integer | `7` | The first hour of the time grid. |
| `endHour` | integer | `20` | The end of the last hour of the time grid. |
| `slotMinutes` | integer | `30` | The step of the drag, in minutes. |
| `hourHeight` | integer | `48` | The height of one hour, in pixels. |
| `timeGrid` | bool | `true` | Week and day views draw an hour grid. At `false`: free-height columns with a stack of cards. |
| `closedWeekdays` | array | `[]` | Days of the week that are closed, 0 is Sunday: `[6, 0]`. |
| `closedDates` | array | `[]` | Dates that are closed, as `YYYY-MM-DD`. |
| `dayHref` | string or null | `null` | A link for the day number, with `{date}`. |
| `dayClickable` | bool | `false` | Without `dayHref`, make the day number a button that fires `event-calendar:day`. |
| `weekNumbers` | bool | `false` | Show the ISO week numbers. |
| `weekHref` | string or null | `null` | A link for the week number, with `{date}` (the first day of the week). |
| `weekClickable` | bool | `false` | Without `weekHref`, make the week number a button that fires `event-calendar:week`. |
| `maxChips` | integer | `3` | The number of chips of a day of the month before "+N". |
| `src` | string or null | `null` | The URL that returns the events of the displayed range. Every event needs a unique `id`. |
| `loadedFrom` | string or null | `null` | With `loadedTo`: the first day of the range the page already holds (`YYYY-MM-DD`). The range must cover the days shown: in the month view from the first to the last cell of the grid (days of the neighbouring months included), in the week view the seven days, in the year view 1 January to 31 December, in the timeline view the period of the timeline. `event-calendar:change` returns `detail.from` and `detail.to` of the range actually shown, to compute both values. |
| `loadedTo` | string or null | `null` | With `loadedFrom`: the last day of that range. `src` is not called while the view stays inside it; a range that does not cover the grid still calls `src`. |
| `params` | array | `{}` | Extra query parameters of `src`. |
| `urlPattern` | string or null | `null` | A path kept in the address bar, with `{view}` and `{date}`. |
| `timelineDays` | integer | `14` | The days of the timeline: a multiple of 7 starts on the first day of the week, 28 to 31 is the whole month. |
| `searchable` | bool | `false` | Show the search field of the timeline. |
| `laneHeight` | integer | `28` | The height of one lane of events of the timeline, in pixels. |
| `timelineHeight` | integer | `480` | The height of the timeline body, in pixels. |
| `showToolbar` | bool | `true` | Show the bar with the arrows, today, the title and the view switcher. |
| `todayLabel` | string | `Today` | The text of the today button. |
| `previousLabel` | string | `Previous` | The accessible name of the previous arrow. |
| `nextLabel` | string | `Next` | The accessible name of the next arrow. |
| `monthLabel` | string | `Month` | The name of the month view. |
| `weekLabel` | string | `Week` | The name of the week view. |
| `dayLabel` | string | `Day` | The name of the day view. |
| `agendaLabel` | string | `Agenda` | The name of the agenda view. |
| `yearLabel` | string | `Year` | The name of the year view. |
| `timeLabel` | string | `Timeline` | The name of the timeline view. |
| `allDayLabel` | string | `All day` | The label of the all-day row. |
| `noEventsLabel` | string | `No events` | The text of an empty agenda. |
| `moreLabel` | string | `+{count} more` | The link to the events that do not fit a day of the month, with `{count}`. |
| `closedLabel` | string | empty | The text shown on a closed day, none when empty. |
| `weekNumberLabel` | string | `Wk` | The header of the week number column, and the prefix of its accessible name. |
| `weekTitleLabel` | string | `Week {week}` | The week number badge of the title of the week view. |
| `eventsLabel` | string | `{count} events` | The tooltip and accessible name of a day of the year view. |
| `conflictLabel` | string | `Double booking` | The accessible name of a double booking. |
| `errorLabel` | string | `Could not load the events` | The text shown when `src` fails. |
| `retryLabel` | string | `Retry` | The text of the retry button. |
| `loadingLabel` | string | `Loading` | The text announced while `src` loads. |
| `searchLabel` | string | `Search` | The name and placeholder of the timeline search field. |
| `noResourcesLabel` | string | `No results` | The text of a timeline without a matching resource. |
| `toggleGroupLabel` | string | `Toggle {group}` | The accessible name of the button that folds a group, with `{group}`. |
| `resourcesLabel` | string | empty | The header of the first column of the timeline. |
| `label` | string | `Calendar` | The accessible name of the calendar. |

| Block | Description |
| --- | --- |
| `default` | The events, one `EventCalendar:Item` each. |
| `toolbar` | Replaces the whole bar: build it from `Navigation`, `Title`, `Status`, `Search` and `ViewSwitcher`. |
| `chip` | The content of an event chip, with `{title}`, `{time}`, `{color}`, `{resource}`, `{subtitle}`, `{badge}`, `{url}`, the keys of the item's `data` and `{html:key}`. |
| `card` | The content of an event card of the week view without time grid, same placeholders. |
| `footer` | Under the calendar, for a legend for example. |

### `<twig:EventCalendar:Item>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | | The title of the event. |
| `start` | string | | The start: `YYYY-MM-DDTHH:mm`, or `YYYY-MM-DD` for an event of whole days. |
| `end` | string or null | `null` | The end, in the same format (included for whole days). Without it, a timed event lasts one hour. |
| `id` | string or null | `null` | An identifier, returned in the events of the calendar. |
| `color` | `blue`, `green`, `red`, `amber`, `violet`, `slate`, `custom` | `slate` | The color of the chip. |
| `resource` | string or null | `null` | The `id` of the resource (room, person, site) the event belongs to. |
| `subtitle` | string or null | `null` | A second line, for the cards and the `{subtitle}` placeholder. |
| `badge` | string or null | `null` | A short badge, for the cards and the `{badge}` placeholder. |
| `url` | string or null | `null` | A link: the chip becomes an `<a>`. |
| `background` | string or null | `null` | The background of a `custom` color. |
| `border` | string or null | `null` | The border of a `custom` color. |
| `text` | string or null | `null` | The text color of a `custom` color. |
| `data` | array | `{}` | Extra keys, available to the `chip` and `card` blocks and in the events of the calendar. |

| Block | Description |
| --- | --- |
| `default` | Not used: an item draws nothing itself. |

### `<twig:EventCalendar:Toolbar>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `views` | array | `month, week, day, agenda` | The views offered. |
| `searchable` | bool | `false` | Include the search field. |
| `label` | string | `Calendar` | The accessible name of the view switcher. |
| `todayLabel` | string | `Today` | The text of the today button. |
| `previousLabel` | string | `Previous` | The accessible name of the previous arrow. |
| `nextLabel` | string | `Next` | The accessible name of the next arrow. |
| `monthLabel` | string | `Month` | The name of the month view. |
| `weekLabel` | string | `Week` | The name of the week view. |
| `dayLabel` | string | `Day` | The name of the day view. |
| `agendaLabel` | string | `Agenda` | The name of the agenda view. |
| `yearLabel` | string | `Year` | The name of the year view. |
| `timeLabel` | string | `Timeline` | The name of the timeline view. |
| `searchLabel` | string | `Search` | The name of the search field. |
| `errorLabel` | string | `Could not load the events` | The text shown when `src` fails. |
| `retryLabel` | string | `Retry` | The text of the retry button. |
| `loadingLabel` | string | `Loading` | The text announced while loading. |

| Block | Description |
| --- | --- |
| `default` | Replaces the default content of the bar. |

### `<twig:EventCalendar:Navigation>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `previousLabel` | string | `Previous` | The accessible name of the previous arrow. |
| `nextLabel` | string | `Next` | The accessible name of the next arrow. |
| `todayLabel` | string | `Today` | The text of the today button. |

| Block | Description |
| --- | --- |
| `default` | Not used. |

### `<twig:EventCalendar:ViewSwitcher>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `views` | array | `month, week, day, agenda` | The views offered. |
| `label` | string | `Calendar` | The accessible name of the group. |
| `monthLabel` | string | `Month` | The name of the month view. |
| `weekLabel` | string | `Week` | The name of the week view. |
| `dayLabel` | string | `Day` | The name of the day view. |
| `agendaLabel` | string | `Agenda` | The name of the agenda view. |
| `yearLabel` | string | `Year` | The name of the year view. |
| `timeLabel` | string | `Timeline` | The name of the timeline view. |

| Block | Description |
| --- | --- |
| `default` | Not used. |

### `<twig:EventCalendar:Search>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | `Search` | The accessible name and the placeholder. It is shown only in the timeline view. |

| Block | Description |
| --- | --- |
| `default` | Not used. |

### `<twig:EventCalendar:Status>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `errorLabel` | string | `Could not load the events` | The text shown when `src` fails. |
| `retryLabel` | string | `Retry` | The text of the retry button. |
| `loadingLabel` | string | `Loading` | The text announced while loading. |

| Block | Description |
| --- | --- |
| `default` | Not used. |

### `<twig:EventCalendar:Legend>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `entries` | array | `[]` | The entries: `label` and `color` (a named color or any CSS color). |

| Block | Description |
| --- | --- |
| `default` | Not used. |

`EventCalendar:Title` (the title of the period, a live region) and `EventCalendar:Body` (where the view is drawn) take no props: pass a `class` to restyle them.
