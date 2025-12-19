import Sequelize, { Model } from 'sequelize';

class User extends Model {
    static init(sequelize) {
        super.init({
            id: {
                type: Sequelize.UUID,
                defaultValue: Sequelize.UUIDV4,
                primaryKey: true,
            },
            name: {
                type: Sequelize.STRING,
                allowNull: false
            },
            age: {
                type: Sequelize.INTEGER,
                allowNull: false  
            },
            email: {
                type: Sequelize.STRING,
                allowNull: false,
                unique: true
            },
        }, {
            sequelize,
            tableName: 'users',
            timestamps: true,
            underscored: true,
            underscoredAll: true,
        });
    }
}
export default User;