Ext.define('iPlusERP.ux.contextMenu.TabPlacementMenu', {
	extend: 'Ext.menu.Menu',

    tabPanel: false,

    initComponent: function () {
        this.items = [
            this.getTopPlacementItem(),
            this.getRightPlacementItem(),
            this.getBottomPlacementItem(),
            this.getLeftPlacementItem()
        ];

        this.callParent();
    },

    getTopPlacementItem: function () {
        if (!this.topPlacementItem) {
            this.topPlacementItem = Ext.create('Ext.menu.Item', {
                text: "Top",
                glyph: 'xf062@FontAwesome',
                position: 'top',
                handler: this.changePositionHandler,
                scope: this
            });
        }
        return this.topPlacementItem;
    },

    getRightPlacementItem: function () {
        if (!this.rightPlacementItem) {
            this.rightPlacementItem = Ext.create('Ext.menu.Item', {
                text: "Right",
                glyph: 'xf061@FontAwesome',
                position: 'right',
                handler: this.changePositionHandler,
                scope: this
            });
        }
        return this.rightPlacementItem;
    },

    getBottomPlacementItem: function () {
        if (!this.bottomPlacementItem) {
            this.bottomPlacementItem = Ext.create('Ext.menu.Item', {
                text: "Bottom",
                glyph: 'xf063@FontAwesome',
                position: 'bottom',
                handler: this.changePositionHandler,
                scope: this
            });
        }
        return this.bottomPlacementItem;
    },

    getLeftPlacementItem: function () {
        if (!this.leftPlacementItem) {
            this.leftPlacementItem = Ext.create('Ext.menu.Item', {
                text: "Left",
                glyph: 'xf060@FontAwesome',
                position: 'left',
                handler: this.changePositionHandler,
                scope: this
            });
        }
        return this.leftPlacementItem;
    },

    getTabPanel: function () {
        return this.tabPanel;
    },

    changePositionHandler: function (menuItem) {
        this.getTabPanel().setTabPosition(menuItem.position)
    },

    setTabPosition: function (tabPosition) {
        this.items.each(function(menuItem) {
            menuItem.setDisabled(menuItem.position == tabPosition);
        }, this);
    }
});