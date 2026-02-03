import {
    animate,
    group,
    keyframes,
    query,
    stagger,
    state,
    style,
    transition,
    trigger
} from '@angular/animations';

// Fade In Up Animation
export const fadeInUp = trigger('fadeInUp', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.6s cubic-bezier(0.22, 0.9, 0.35, 1)',
            style({ opacity: 1, transform: 'translateY(0)' }))
    ])
]);

// Fade In Down Animation
export const fadeInDown = trigger('fadeInDown', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-30px)' }),
        animate('0.6s cubic-bezier(0.22, 0.9, 0.35, 1)',
            style({ opacity: 1, transform: 'translateY(0)' }))
    ])
]);

// Fade In Animation
export const fadeIn = trigger('fadeIn', [
    transition(':enter', [
        style({ opacity: 0 }),
        animate('0.5s ease-out', style({ opacity: 1 }))
    ])
]);

// Slide In Left Animation
export const slideInLeft = trigger('slideInLeft', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-50px)' }),
        animate('0.7s cubic-bezier(0.22, 0.9, 0.35, 1)',
            style({ opacity: 1, transform: 'translateX(0)' }))
    ])
]);

// Slide In Right Animation
export const slideInRight = trigger('slideInRight', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateX(50px)' }),
        animate('0.7s cubic-bezier(0.22, 0.9, 0.35, 1)',
            style({ opacity: 1, transform: 'translateX(0)' }))
    ])
]);

// Scale In Animation
export const scaleIn = trigger('scaleIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.8)' }),
        animate('0.5s cubic-bezier(0.22, 0.9, 0.35, 1)',
            style({ opacity: 1, transform: 'scale(1)' }))
    ])
]);

// Stagger List Animation
export const staggerList = trigger('staggerList', [
    transition(':enter', [
        query(':enter', [
            style({ opacity: 0, transform: 'translateY(20px)' }),
            stagger(100, [
                animate('0.5s cubic-bezier(0.22, 0.9, 0.35, 1)',
                    style({ opacity: 1, transform: 'translateY(0)' }))
            ])
        ], { optional: true })
    ])
]);

// Card Animation
export const cardAnimation = trigger('cardAnimation', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px) scale(0.95)' }),
        animate('0.5s cubic-bezier(0.22, 0.9, 0.35, 1)',
            style({ opacity: 1, transform: 'translateY(0) scale(1)' }))
    ])
]);

// Stagger Cards Animation
export const staggerCards = trigger('staggerCards', [
    transition(':enter', [
        query('.card, .stat, .pfp-card', [
            style({ opacity: 0, transform: 'translateY(30px) scale(0.95)' }),
            stagger(80, [
                animate('0.6s cubic-bezier(0.22, 0.9, 0.35, 1)',
                    style({ opacity: 1, transform: 'translateY(0) scale(1)' }))
            ])
        ], { optional: true })
    ])
]);

// Hero Animation
export const heroAnimation = trigger('heroAnimation', [
    transition(':enter', [
        group([
            query('.hero__left', [
                style({ opacity: 0, transform: 'translateX(-50px)' }),
                animate('0.8s 0.2s cubic-bezier(0.22, 0.9, 0.35, 1)',
                    style({ opacity: 1, transform: 'translateX(0)' }))
            ], { optional: true }),
            query('.hero__right', [
                style({ opacity: 0, transform: 'translateX(50px)' }),
                animate('0.8s 0.4s cubic-bezier(0.22, 0.9, 0.35, 1)',
                    style({ opacity: 1, transform: 'translateX(0)' }))
            ], { optional: true })
        ])
    ])
]);

// Navbar Animation
export const navbarAnimation = trigger('navbarAnimation', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-20px)' }),
        animate('0.6s ease-out',
            style({ opacity: 1, transform: 'translateY(0)' }))
    ])
]);

// Float Animation
export const floatAnimation = trigger('floatAnimation', [
    state('float', style({ transform: 'translateY(0)' })),
    transition('* => float', [
        animate('3s ease-in-out', keyframes([
            style({ transform: 'translateY(0)', offset: 0 }),
            style({ transform: 'translateY(-10px)', offset: 0.5 }),
            style({ transform: 'translateY(0)', offset: 1 })
        ]))
    ])
]);

// Pulse Animation
export const pulseAnimation = trigger('pulseAnimation', [
    transition(':enter', [
        animate('2s ease-in-out', keyframes([
            style({ transform: 'scale(1)', opacity: 0.55, offset: 0 }),
            style({ transform: 'scale(1.06)', opacity: 0.7, offset: 0.5 }),
            style({ transform: 'scale(1)', opacity: 0.55, offset: 1 })
        ]))
    ])
]);

// Stats Counter Animation
export const statsAnimation = trigger('statsAnimation', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(40px)' }),
        animate('0.8s 0.3s cubic-bezier(0.22, 0.9, 0.35, 1)',
            style({ opacity: 1, transform: 'translateY(0)' }))
    ])
]);

// FAQ Accordion Animation
export const accordionAnimation = trigger('accordionAnimation', [
    state('closed', style({
        height: '0',
        opacity: 0,
        overflow: 'hidden'
    })),
    state('open', style({
        height: '*',
        opacity: 1
    })),
    transition('closed <=> open', [
        animate('0.3s ease-in-out')
    ])
]);

// Page Transition Animation
export const pageAnimation = trigger('pageAnimation', [
    transition(':enter', [
        style({ opacity: 0 }),
        animate('0.4s ease-out', style({ opacity: 1 }))
    ]),
    transition(':leave', [
        animate('0.3s ease-in', style({ opacity: 0 }))
    ])
]);

// Router Animation
export const routeAnimation = trigger('routeAnimation', [
    transition('* <=> *', [
        style({ position: 'relative' }),
        query(':enter, :leave', [
            style({
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%'
            })
        ], { optional: true }),
        query(':enter', [
            style({ opacity: 0, transform: 'translateY(20px)' })
        ], { optional: true }),
        query(':leave', [
            animate('0.3s ease-out', style({ opacity: 0, transform: 'translateY(-20px)' }))
        ], { optional: true }),
        query(':enter', [
            animate('0.4s 0.1s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
        ], { optional: true })
    ])
]);

// Skill Bar Animation
export const skillBarAnimation = trigger('skillBarAnimation', [
    transition(':enter', [
        style({ width: '0%' }),
        animate('1s 0.5s cubic-bezier(0.22, 0.9, 0.35, 1)', style({ width: '*' }))
    ])
]);

// Bounce Animation
export const bounceAnimation = trigger('bounceAnimation', [
    transition(':enter', [
        animate('0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)', keyframes([
            style({ transform: 'scale(0)', offset: 0 }),
            style({ transform: 'scale(1.2)', offset: 0.7 }),
            style({ transform: 'scale(1)', offset: 1 })
        ]))
    ])
]);

// Hover Scale Animation (for use with @HostBinding)
export const hoverScale = trigger('hoverScale', [
    state('normal', style({ transform: 'scale(1)' })),
    state('hovered', style({ transform: 'scale(1.05)' })),
    transition('normal <=> hovered', animate('0.2s ease-out'))
]);
