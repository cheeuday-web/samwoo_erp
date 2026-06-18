Ext.define('iPlusERP.ux.button.GroupButton', {
	extend: 'Ext.button.Button',
    alias: 'widget.groupbutton',
    toggleGroup: 'defaultGroup',
    initComponent: function(){
        var me = this;
        me.callParent(arguments);
    },
    toggleHandler: function(button, state){
        var me = this;
        if(!(me.pressed || Ext.ButtonToggleManager.getPressed(me.toggleGroup))){
            me.toggle(true, true);
        }
    }
});