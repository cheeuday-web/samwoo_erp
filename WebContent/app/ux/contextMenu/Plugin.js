Ext.define('iPlusERP.ux.contextMenu.Plugin', {
    extend: 'Ext.plugin.Abstract',
    alias: 'plugin.contextmenu',
    requires: [
        'iPlusERP.ux.contextMenu.Menu'
    ],
    init: function (tabPanel) {
        var tabBar = tabPanel.getTabBar();
        tabBar.on('add', this.onTabAdd, this);
    },

    onTabAdd: function (tabBar, tab) {
        if (tab.renderd) {
            this.addContextMenuToTab(tab);
        } else {
            tab.on('afterrender', this.addContextMenuToTab, this, {single: true});
        }
    },

    addContextMenuToTab: function (tab) {
        var contextMenu = this.getContextMenu();
        tab.getEl().on('contextmenu', function (e) {
            e.preventDefault();
            contextMenu.setTab(tab);
            contextMenu.showAt(e.getX(), e.getY());
        }, this);
    },

    getContextMenu: function () {
        if (!this.contextMenu) {
            this.contextMenu = Ext.create('iPlusERP.ux.contextMenu.Menu', {
                tabPanel: this.getCmp()
            });
        }
        return this.contextMenu;
    }
});