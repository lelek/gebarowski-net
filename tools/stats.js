export function countEvent(name) {
    window.goatcounter?.count?.({ path: name, title: name, event: true });
}
