create policy "chess receive" on realtime.messages for select to authenticated
using (realtime.topic() like 'chess-%' and extension in ('broadcast','presence'));

create policy "chess send" on realtime.messages for insert to authenticated
with check (realtime.topic() like 'chess-%' and extension in ('broadcast','presence'));
