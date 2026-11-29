import { Component, inject, signal, ElementRef } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl, ValidatorFn } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { studio, whatsapp } from '../content/studio';
import { EnquiryService } from '../core/enquiry-service';
function tomorrow() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(Date.now() + 86400000); }
const requiredText: ValidatorFn = c => typeof c.value === 'string' && c.value.trim() ? null : { required: true };
@Component({ imports: [ReactiveFormsModule], templateUrl: './enquire.html' })
export class Enquire {
    s = studio;
    min = tomorrow();
    ready = whatsapp('Hello');
    preview = signal('');
    pending = signal(false);
    reference = signal('');
    error = signal('');
    attempt = signal(false);
    wa = whatsapp;
    private fb = inject(FormBuilder).nonNullable;
    private api = inject(EnquiryService);
    private el = inject(ElementRef<HTMLElement>);
    private key = crypto.randomUUID();
    private previous = '';
    form = this.fb.group({ name: ['', [requiredText, Validators.maxLength(100)]], service: [inject(ActivatedRoute).snapshot.queryParamMap.get('service') || '', (c: AbstractControl) => studio.services.includes(c.value) ? null : { service: true }], venue: ['', [requiredText, Validators.maxLength(180)]], undecided: false, date: ['', [Validators.required, (c: AbstractControl) => c.value >= tomorrow() ? null : { date: true }]], undated: false, method: 'email', email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]], country: '+91', phone: '', duration: ['', Validators.maxLength(80)], notes: ['', Validators.maxLength(1000)], consent: [false, Validators.requiredTrue], website: '' });
    constructor() { this.sync(); this.form.controls.method.valueChanges.subscribe(() => this.sync()); this.form.controls.undated.valueChanges.subscribe(v => this.toggle(this.form.controls.date, !v)); this.form.controls.undecided.valueChanges.subscribe(v => this.toggle(this.form.controls.venue, !v)); }
    private toggle(c: AbstractControl, on: boolean) { on ? c.enable({ emitEvent: false }) : c.disable({ emitEvent: false }); }
    private sync() { const c = this.form.controls; const email = c.method.value === 'email'; this.toggle(c.email, email); this.toggle(c.phone, !email); c.phone.setValidators([Validators.required, Validators.pattern(/^\d{4,14}$/)]); c.phone.updateValueAndValidity({ emitEvent: false }); }
    invalid(key: keyof typeof this.form.controls) { const c = this.form.controls[key]; return c.invalid && (this.attempt() || c.touched); }
    message() { const v = this.form.getRawValue(); this.preview.set(['Hello AK Photography!', v.service || 'Photography enquiry', v.undated ? 'Date not finalised' : v.date || 'Date not finalised', v.undecided ? 'Venue still deciding' : v.venue, v.notes].filter(Boolean).join('\n')); }
    async send() {
        if (this.pending() || this.reference())
            return;
        this.attempt.set(true);
        const v = this.form.getRawValue();
        const number = v.phone.startsWith('+') ? v.phone : v.country + v.phone;
        if (v.method === 'whatsapp' && !/^\+[1-9]\d{6,14}$/.test(number))
            this.form.controls.phone.setErrors({ number: true });
        if (this.form.invalid) {
            this.el.nativeElement.querySelector('input.ng-invalid,select.ng-invalid,textarea.ng-invalid')?.focus();
            return;
        }
        const payload = { name: v.name.trim(), service: v.service, venue: v.undecided ? 'Still deciding' : v.venue.trim(), date: v.undated ? null : v.date, method: v.method, contact: v.method === 'email' ? v.email.trim() : number, duration: v.duration, notes: v.notes, consent: v.consent, website: v.website };
        const serial = JSON.stringify(payload);
        if (serial !== this.previous) {
            this.key = crypto.randomUUID();
            this.previous = serial;
        }
        this.pending.set(true);
        this.error.set('');
        try {
            this.reference.set(await this.api.send({ ...payload, key: this.key }));
        }
        catch {
            this.error.set('Your enquiry could not be confirmed. Your details are still here. Please retry.');
        }
        finally {
            this.pending.set(false);
        }
    }
}
