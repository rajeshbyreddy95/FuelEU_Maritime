"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PoolingController = void 0;
const inversify_1 = require("inversify");
const CreatePoolUseCase_1 = require("@core/application/CreatePoolUseCase");
let PoolingController = class PoolingController {
    constructor(createPoolUseCase) {
        this.createPoolUseCase = createPoolUseCase;
    }
    async createPool(req, res) {
        try {
            const { year, members } = req.body;
            if (!year || !members || !Array.isArray(members)) {
                res.status(400).json({ error: 'year and members (array with shipId, cbBefore) required' });
                return;
            }
            const result = await this.createPoolUseCase.execute(year, members);
            res.status(201).json({
                data: {
                    poolId: result.poolId,
                    members: result.members.map((m) => m.toPrimitive()),
                },
                success: true,
            });
        }
        catch (error) {
            const status = error.statusCode || 400;
            res.status(status).json({ error: error.message });
        }
    }
};
exports.PoolingController = PoolingController;
exports.PoolingController = PoolingController = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)('CreatePoolUseCase')),
    __metadata("design:paramtypes", [CreatePoolUseCase_1.CreatePoolUseCase])
], PoolingController);
//# sourceMappingURL=PoolingController.js.map