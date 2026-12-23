import { useState } from 'react';
import toast from 'react-hot-toast';
import { accountApi } from '../api/services';
import { errorMessage } from '../api/http';

export default function AccountPage() {
  const blank = { currentPassword: '', newPassword: '' };
  const [form, setForm] = useState(blank);
  const save = async (e) => {
    e.preventDefault();
    try { toast.success((await accountApi.change(form)).message); setForm(blank); } catch (err) { toast.error(errorMessage(err)); }
  };
  const field = (key, label) => <label className="field">{label}<input type="password" required value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></label>;
  return (
    <form className="panel inline-form" onSubmit={save}>
      {field('currentPassword', 'Current password')}{field('newPassword', 'New password (8+, letter and number)')}
      <button className="button button-primary">Change password</button>
    </form>
  );
}
