import { Directive, ElementRef, inject, input } from "@angular/core";
import { LogDirective } from "./log.directive";

// this is and attribute directive
@Directive({
    selector: 'a[appSafeLink]',
    standalone: true,
    host: {
        '(click)': 'onConfirmLeavePage($event)'
    },
    // hostDirectives applies reusable directive behavior to this directive's host.
    // Use it when the host should always get that behavior without adding another
    // directive attribute in each template. Here, LogDirective logs link clicks.
    hostDirectives: [LogDirective]
})
export class SafeLinkDirective {
    queryParam = input('myapp', { alias: 'appSafeLink' })
    private hostElementRef = inject<ElementRef<HTMLAnchorElement>>(ElementRef);

    constructor() {
        console.log('SafeLink directive is active.');
    }

    onConfirmLeavePage(event: MouseEvent) {
        const wantsToLeave = window.confirm('Do you want to leave the app?');

        if (wantsToLeave){
            const address = this.hostElementRef.nativeElement.href;

            this.hostElementRef.nativeElement.href = address + '?from=' + this.queryParam();

            return;
        }

        event.preventDefault();
    }
}