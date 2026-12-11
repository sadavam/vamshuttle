import { useState } from 'react'
import Card from '../../components/common/Card'
import Icon from '../../components/common/Icon'
import Button from '../../components/common/Button'
import { ICONS } from '../../assets/icons/icons'
import { BRANCHES } from '../../constants/branches'
import { useSettings } from '../../contexts/SettingsContext'

const BRANCH_OPTIONS = Object.values(BRANCHES)

function SettingsPage() {
  const [notifications, setNotifications] = useState(true)
  const { defaultBranch, setDefaultBranch } = useSettings()

  return (
    <div className="settings-page">
      <h1 className="settings-page__title">Settings</h1>

      <div className="settings-page__sections">
        {/* Notifications */}
        <Card>
          <Card.Body>
            <div className="settings-item">
              <div className="settings-item__info">
                <Icon name={ICONS.NOTIFICATIONS} color="primary" />
                <div className="settings-item__text">
                  <span className="settings-item__label">Notifications</span>
                  <span className="settings-item__description">Receive booking confirmations and shuttle reminders</span>
                </div>
              </div>
              <button
                className={`settings-toggle${notifications ? ' settings-toggle--active' : ''}`}
                onClick={() => setNotifications((prev) => !prev)}
                role="switch"
                aria-checked={notifications}
                aria-label="Toggle notifications"
              >
                <span className="settings-toggle__knob" />
              </button>
            </div>
          </Card.Body>
        </Card>

        {/* Default Branch */}
        <Card>
          <Card.Body>
            <div className="settings-item settings-item--column">
              <div className="settings-item__info">
                <Icon name={ICONS.LOCATION_ON} color="primary" />
                <div className="settings-item__text">
                  <span className="settings-item__label">Default Branch</span>
                  <span className="settings-item__description">Used for filtering evening shuttles</span>
                </div>
              </div>
              <div className="settings-item__options" role="group" aria-label="Select default branch">
                {BRANCH_OPTIONS.map((branch) => (
                  <Button
                    key={branch}
                    label={branch}
                    variant={defaultBranch === branch ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => setDefaultBranch(branch)}
                  />
                ))}
              </div>
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  )
}

export default SettingsPage
