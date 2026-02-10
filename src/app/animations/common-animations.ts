import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

export const listAnimation = trigger('listAnimation', [
    transition('* <=> *', [
        query(':enter', [
            style({ opacity: 0, transform: 'translateY(15px)' }),
            stagger('50ms', [
                animate('300ms cubic-bezier(0.35, 0, 0.25, 1)',
                    style({ opacity: 1, transform: 'translateY(0)' }))
            ])
        ], { optional: true }),
        query(':leave', [
            animate('200ms ease-out', style({ opacity: 0, transform: 'scale(0.95)' }))
        ], { optional: true })
    ])
]);

export const fadeSlide = trigger('fadeSlide', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
    ]),
    transition(':leave', [
        animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(10px)' }))
    ])
]);

export const chipAnimation = trigger('chipAnimation', [
    transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.8)' }),
        animate('250ms cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            style({ opacity: 1, transform: 'scale(1)' }))
    ])
]);

// Sidebar nav entrance animation (staggered).
// Note: this is intentionally generic and relies on explicit classes in templates.
export const sidebarNavStagger = trigger('sidebarNavStagger', [
    transition(':enter', [
        query('.sidebar-nav-item, .sidebar-footer button', [
            style({ opacity: 0, transform: 'translateX(-12px)' }),
            stagger('70ms', [
                animate(
                    '320ms cubic-bezier(0.2, 0.9, 0.2, 1)',
                    style({ opacity: 1, transform: 'translateX(0)' })
                )
            ])
        ], { optional: true })
    ])
]);
