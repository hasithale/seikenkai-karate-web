// Replace the demo adapter with an API transport when the association supplies an endpoint.
export async function submitInquiry(kind: 'registration' | 'contact', data: FormData) {
  if (!data.get('fullName')) throw new Error('A full name is required.');
  await new Promise(resolve => setTimeout(resolve, 450));
  return kind === 'registration'
    ? 'Demo registration validated. Your details were not sent or saved.'
    : 'Demo inquiry validated. Your message was not sent or saved.';
}
