import { Injectable } from '@angular/core';
import { studio } from '../content/studio';
@Injectable({ providedIn: 'root' })
export class EnquiryService {
    async send(payload: object): Promise<string> { const response = await fetch(studio.api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); if (!response.ok)
        throw Error('Delivery failed'); const { reference } = await response.json(); if (typeof reference !== 'string' || !reference)
        throw Error('Missing reference'); return reference; }
}
