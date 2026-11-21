import type { InstalledApp } from "../../../../contracts/launcher";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { SettingsSection } from "../../../components/SettingsSection/SettingsSection";
import type { SettingsActions, SettingsServices } from "../../../types";
import { AppOption } from "../AppOption/AppOption";
import { AppStoreOption } from "../AppStoreOption/AppStoreOption";
import { FireplaceOption } from "../FireplaceOption/FireplaceOption";

import styles from "./HomeAppsSettings.module.css";

interface Props {
  actions: SettingsActions;
  active: boolean;
  apps: readonly InstalledApp[];
  describeApp: SettingsServices["describeApp"];
  fireplaceId: string;
  home: readonly string[];
}

export const HomeAppsSettings = ({ home, apps, actions, describeApp, fireplaceId, active }: Props) => {
  const { t } = useTranslation();
  return (
    <SettingsSection title={t("apps.show")} description={t("apps.hint")}>
      {/* Apps come first so OK on the first tile adds to Home; the store only installs new apps. */}
      <div id="all-apps" class={styles.grid}>
        <FireplaceOption
          id={fireplaceId}
          selected={home.includes(fireplaceId)}
          onSelect={() => actions.toggleApp(fireplaceId)}
        />
        {apps.map((app) => (
          <AppOption
            key={app.id}
            app={app}
            selected={home.includes(app.id)}
            active={active}
            onSelect={() => actions.toggleApp(app.id)}
            describeApp={describeApp}
          />
        ))}
        <AppStoreOption onSelect={actions.openStore} />
      </div>
    </SettingsSection>
  );
};
