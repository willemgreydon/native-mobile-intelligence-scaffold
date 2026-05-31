# Performance Checklist

## App Start
- [ ] Cold start < 2s on mid-range device
- [ ] Warm start < 500ms
- [ ] No blocking operations on main thread at startup
- [ ] Splash screen dismissed as soon as app is interactive

## Rendering
- [ ] 60fps maintained during scroll (no dropped frames)
- [ ] FlatList / SectionList used for all long lists (not map())
- [ ] getItemLayout provided for fixed-height list items
- [ ] Image resizeMode and dimensions specified

## Memory
- [ ] No memory leaks in navigation (screens unmount cleanly)
- [ ] Large images resized before display
- [ ] Subscription / event listener cleanup in useEffect
- [ ] No uncontrolled cache growth

## Network
- [ ] API requests cached where appropriate
- [ ] Loading state shown within 200ms of request start
- [ ] Retry logic with exponential backoff
- [ ] Requests cancelled on component unmount

## Bundle Size
- [ ] No unused dependencies
- [ ] Large assets (images, fonts) lazy loaded where possible
- [ ] Tree shaking effective (no barrel file anti-patterns in hot path)
