# Accessibility Checklist

## iOS — VoiceOver
- [ ] All interactive elements have accessibilityLabel
- [ ] accessibilityHint added where action is not obvious
- [ ] accessibilityRole set correctly (button, header, image, etc.)
- [ ] Focus order follows reading order
- [ ] Modal / sheet announces correctly
- [ ] Loading states announce via accessibilityLiveRegion
- [ ] No keyboard trap

## Android — TalkBack
- [ ] All interactive elements have contentDescription
- [ ] importantForAccessibility="no" on decorative views
- [ ] Logical focus order
- [ ] Double-tap to activate works on all tappables
- [ ] Swipe navigation covers all screens

## Visual
- [ ] Text contrast ratio >= 4.5:1 (body), >= 3:1 (large text)
- [ ] Do not rely on color alone to convey status
- [ ] Focus indicator visible when navigating with keyboard/switch
- [ ] No content behind safe area insets

## Touch
- [ ] Touch targets >= 44x44pt (iOS) / 48x48dp (Android)
- [ ] Sufficient space between adjacent targets
- [ ] Long press / secondary actions accessible without gesture

## Motion & Timing
- [ ] Respect reduceMotion — no essential info conveyed via animation only
- [ ] Timed content can be paused or dismissed
- [ ] Auto-advancing content (carousels) can be paused

## Dynamic Type / Font Scale
- [ ] App layout correct at smallest and largest Dynamic Type size (iOS)
- [ ] Text does not clip or overflow at 200% font scale (Android)
