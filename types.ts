export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface SocialLink {
  url?: string;
  icon?: string;
  platform?: string;
}

export interface CosmicFile {
  url: string;
  imgix_url: string;
}

export interface SiteSettings extends CosmicObject {
  type: 'site-settings';
  metadata: {
    site_name?: string;
    tagline?: string;
    logo?: CosmicFile;
    footer_text?: string;
    dashboard_report_link?: string;
    social_links?: SocialLink[];
  };
}

export interface NavigationItem extends CosmicObject {
  type: 'navigation-items';
  metadata: {
    label?: string;
    url?: string;
    order?: number | string;
    open_in_new_tab?: boolean | string;
  };
}

export interface ContentBlock extends CosmicObject {
  type: 'content-blocks';
  metadata: {
    block_type?: string | { key: string; value: string };
    heading?: string;
    body?: string;
    image?: CosmicFile;
    button_label?: string;
    button_url?: string;
  };
}

export interface Page extends CosmicObject {
  type: 'pages';
  metadata: {
    seo_description?: string;
    featured_image?: CosmicFile;
    page_content?: string;
    content_blocks?: ContentBlock[];
  };
}

export interface DashboardStats {
  pages: number;
  contentBlocks: number;
  navigationItems: number;
  hasReportLink: boolean;
}