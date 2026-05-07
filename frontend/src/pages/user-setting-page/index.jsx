import UserTable from './UserTable'

export default function UserSettingsPage() {
  return (
    <div className="page-side">
      <h1 className="underline underline-offset-8 text-2xl">
        Kullanıcı Ayarları Sayfası
      </h1>
      <UserTable />
    </div>
  )
}
