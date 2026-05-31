# Native UX Checklist

## Navigation
- [ ] Back navigation works on all screens (iOS swipe + Android button)
- [ ] No orphaned screens (every screen reachable from nav)
- [ ] Deep links work for all primary screens
- [ ] Navigation state persists across background/foreground
- [ ] Modal dismissal always available

## Layout
- [ ] Safe area insets respected on all screens
- [ ] Notch / Dynamic Island / punch hole camera not covered
- [ ] Home indicator area clear of interactive elements
- [ ] Keyboard avoidance implemented for input screens
- [ ] Landscape orientation handled (or explicitly disabled)

## Touch
- [ ] All touch targets >= 44pt / 48dp
- [ ] Visual active state feedback on all pressables
- [ ] No overlapping touch targets
- [ ] Scroll views do not block other gestures unintentionally

## Typography
- [ ] Minimum font size 11pt / 11sp
- [ ] Dynamic Type supported (iOS)
- [ ] Font scale supported (Android)
- [ ] Text does not overflow at 200% scale

## Performance (perceived)
- [ ] Skeleton / loading states on async screens
- [ ] List items do not reflow during scroll
- [ ] Images have fixed aspect ratio to avoid layout shifts

## Error States
- [ ] Network error state on all API screens
- [ ] Empty state on all list screens
- [ ] Input validation feedback inline (not alert only)
- [ ] Retry action available on all error states
