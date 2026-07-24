'use client';

import { useState } from 'react';
import { Icon } from 'components/site/icons';
import { serviceOptions } from 'data/business';

export function BookingForm() {
    const [status, setStatus] = useState(null); // null | 'pending' | 'ok' | 'error'
    const [error, setError] = useState(null);

    const handleSubmit = async (event) => {
        event.preventDefault();
        const form = event.target;
        try {
            setStatus('pending');
            setError(null);
            const formData = new FormData(form);
            const res = await fetch('/__forms.html', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(formData).toString()
            });
            if (res.ok) {
                setStatus('ok');
                form.reset();
            } else {
                setStatus('error');
                setError(`${res.status} ${res.statusText}`);
            }
        } catch (e) {
            setStatus('error');
            setError(`${e}`);
        }
    };

    if (status === 'ok') {
        return (
            <div className="grid gap-4 py-10 text-center place-items-center">
                <span className="grid w-16 h-16 rounded-2xl place-items-center bg-accent/10 text-accent">
                    <Icon name="check" className="w-8 h-8" strokeWidth={2.5} />
                </span>
                <h3 className="text-ink">Dziękujemy za zgłoszenie!</h3>
                <p className="max-w-sm text-slate-500">
                    Otrzymaliśmy Twoją prośbę o wizytę. Oddzwonimy w godzinach pracy, aby potwierdzić dogodny termin.
                </p>
                <button type="button" onClick={() => setStatus(null)} className="mt-2 btn btn-outline-dark">
                    Wyślij kolejne zgłoszenie
                </button>
            </div>
        );
    }

    return (
        <form name="rezerwacja" onSubmit={handleSubmit} className="grid gap-4">
            <input type="hidden" name="form-name" value="rezerwacja" />
            <p className="hidden">
                <label>
                    Nie wypełniaj tego pola: <input name="bot-field" />
                </label>
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5">
                    <span className="text-sm font-medium text-ink">Imię i nazwisko *</span>
                    <input name="name" type="text" required placeholder="Jan Kowalski" className="field" />
                </label>
                <label className="grid gap-1.5">
                    <span className="text-sm font-medium text-ink">Telefon *</span>
                    <input name="phone" type="tel" required placeholder="500 600 700" className="field" />
                </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5">
                    <span className="text-sm font-medium text-ink">Marka i model auta</span>
                    <input name="car" type="text" placeholder="np. Volkswagen Golf" className="field" />
                </label>
                <label className="grid gap-1.5">
                    <span className="text-sm font-medium text-ink">Zakres usługi</span>
                    <select name="service" defaultValue="" className="field">
                        <option value="" disabled>
                            Wybierz usługę…
                        </option>
                        {serviceOptions.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            <label className="grid gap-1.5">
                <span className="text-sm font-medium text-ink">Preferowany termin</span>
                <input name="date" type="date" className="field" />
            </label>

            <label className="grid gap-1.5">
                <span className="text-sm font-medium text-ink">Opis usterki / wiadomość</span>
                <textarea
                    name="message"
                    rows={3}
                    placeholder="Opisz krótko problem lub czego potrzebujesz…"
                    className="resize-none field"
                />
            </label>

            <button type="submit" disabled={status === 'pending'} className="btn btn-accent btn-lg disabled:opacity-60">
                {status === 'pending' ? 'Wysyłanie…' : 'Wyślij zgłoszenie'}
                {status !== 'pending' && <Icon name="arrow" className="w-5 h-5" strokeWidth={2} />}
            </button>

            {status === 'error' && (
                <p className="text-sm text-red-600">
                    Nie udało się wysłać zgłoszenia ({error}). Zadzwoń do nas lub spróbuj ponownie.
                </p>
            )}

            <p className="text-xs text-slate-400">
                Wysyłając formularz, zgadzasz się na kontakt w sprawie wizyty. Nie wysyłamy spamu.
            </p>
        </form>
    );
}
