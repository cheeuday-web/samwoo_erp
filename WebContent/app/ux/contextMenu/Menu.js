Ext.define('iPlusERP.ux.contextMenu.Menu', {
	extend: 'Ext.menu.Menu',
    requires: [
        'iPlusERP.ux.contextMenu.TabPlacementMenu'
    ],

    tabPanel: false,
    tab: false,

    initComponent: function () {
        this.items = [
            this.getCloseTab(),
            this.getCloseAllTabs(),
            this.getCloseOtherTabs(),
            this.getCloseRightTabs(),
//            '-', {
//                xtype: 'menuitem',
//                text: "Tab Placement",
//                menu: this.getTabPlacementMenu()
//            }
        ];
        this.getTabPanel().on('afterlayout', this.onTabPanelAfterLayout, this);
        this.callParent();
    },

    getCloseTab: function () {
        if (!this.closeTab) {
            this.closeTab = Ext.create('Ext.menu.Item', {
                text: replaceLocale("닫기"), 
                iconCls: 'x-fas fa-times',
                handler: this.closeTabHandler,
                scope: this
            });
        }
        return this.closeTab;
    },

    getCloseAllTabs: function () {
        if (!this.closeAllTabs) {
            this.closeAllTabs = Ext.create('Ext.menu.Item', {
                text: replaceLocale("모두 닫기"),
                handler: this.closeAllTabsHandler,
                scope: this
            });
        }
        return this.closeAllTabs;
    },

    getCloseOtherTabs: function () {
        if (!this.closeOtherTabs) {
            this.closeOtherTabs = Ext.create('Ext.menu.Item', {
                text: replaceLocale("다른 탭 닫기"),
                handler: this.closeOtherTabsHandler,
                scope: this
            });
        }
        return this.closeOtherTabs;
    },

    getCloseRightTabs: function () {
        if (!this.closeRightTabs) {
            this.closeRightTabs = Ext.create('Ext.menu.Item', {
                text: replaceLocale("오른쪽으로 탭 닫기"),
                handler: this.closeRightTabsHandler,
                scope: this
            });
        }
        return this.closeRightTabs;
    },

    getTabPlacementMenu: function () {
        if (!this.tabPlacementMenu) {
            this.tabPlacementMenu = Ext.create('iPlusERP.ux.contextMenu.TabPlacementMenu', {
                tabPanel: this.tabPanel
            });
        }
        return this.tabPlacementMenu;
    },

    getTabPanel: function () {
        return this.tabPanel;
    },

    setTab: function (tab) {
        this.tab = tab;
        return this;
    },

    getTab: function (tab) {
        return this.tab;
    },

    onTabPanelAfterLayout: function (tabPanel) {
        this.getTabPlacementMenu().setTabPosition(tabPanel.getTabPosition());
    },

    closeTabHandler: function () {
        if (!this.getTab().closable) {
    		return;
        }
        this.getTabPanel().getTabBar().closeTab(this.getTab());
    },

    closeAllTabsHandler: function () {
//        this.getTabPanel().removeAll();
        var tabBar = this.getTabPanel().getTabBar(),
	        tabs = tabBar.query('tab');
	    Ext.Array.each(tabs, function (tab) {
            if (tab.closable) {
                tabBar.closeTab(tab);
            }
	    }, this);
    },

    closeOtherTabsHandler: function () {
        var tabBar = this.getTabPanel().getTabBar(),
            tabs = tabBar.query('tab');
        Ext.Array.each(tabs, function (tab) {
            if (tab.getId() != this.getTab().getId()) {
                if (tab.closable) {
	        		tabBar.closeTab(tab);
                }
            }
        }, this);
    },

    closeRightTabsHandler: function () {
        var tabBar = this.getTabPanel().getTabBar(),
            tabs = tabBar.query('tab');
        Ext.Array.each(tabs, function (tab) {
            if (tab.x > this.getTab().x) {
                if (tab.closable) {
	        		tabBar.closeTab(tab);
                }
            }
        }, this);
    }
});